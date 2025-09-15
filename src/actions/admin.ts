"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import jwt from "jsonwebtoken";
import dbConnect from "@/lib/mongoose";
import User from "@/lib/user.model";
import { revalidatePath } from "next/cache";

interface AdminStats {
  totalUsers: number;
  totalStudents: number;
  totalAlumni: number;
  totalAdmins: number;
  recentUsers: {
    _id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string | null;
  }[];
}

interface ProfileEducation {
  institution: string;
  degree: string;
  year: string;
  graduationYear?: string;
}

interface ProfileExperience {
  company: string;
  position: string;
  duration: string;
  description: string;
  startDate?: string;
  endDate?: string;
}

// Admin password validation
export async function validateAdminPassword(password: string) {
  try {
    // In production, this should be stored securely in environment variables
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

    if (password === ADMIN_PASSWORD) {
      // Create admin session token
      const adminToken = jwt.sign(
        { isAdmin: true, timestamp: Date.now() },
        process.env.JWT_SECRET!,
        { expiresIn: "4h" } // Admin session expires in 4 hours
      );

      const cookieStore = await cookies();
      cookieStore.set("admin-session", adminToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 4 * 60 * 60, // 4 hours
        path: "/admin"
      });

      return { success: true, message: "Admin access granted" };
    } else {
      return { success: false, message: "Invalid admin password" };
    }
  } catch (error) {
    console.error("Admin password validation error:", error);
    return { success: false, message: "Authentication failed" };
  }
}

// Verify admin session
export async function verifyAdminSession() {
  try {
    const cookieStore = await cookies();
    const adminToken = cookieStore.get("admin-session")?.value;

    if (!adminToken) {
      return { isValid: false, message: "No admin session found" };
    }
    // Specify the type of decoded token
    const decoded = jwt.verify(adminToken, process.env.JWT_SECRET!) as { isAdmin: boolean };

    if (decoded.isAdmin) {
      return { isValid: true, message: "Valid admin session" };
    } else {
      return { isValid: false, message: "Invalid admin session" };
    }
  } catch (error) {
    console.error("Admin session verification error:", error);
    return { isValid: false, message: "Session verification failed" };
  }
}

// Admin logout
export async function adminLogout() {
  try {
    const cookieStore = await cookies();

    // Clear the admin session cookie
    cookieStore.set("admin-session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 0, // Expire immediately
      path: "/admin"
    });

    redirect("/");
  } catch (error) {
    console.error("Admin logout error:", error);
  }
}

// Admin logout without redirect (for client-side handling)
export async function adminLogoutWithoutRedirect() {
  try {
    const cookieStore = await cookies();

    // Clear the admin session cookie
    cookieStore.set("admin-session", "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 0, // Expire immediately
      path: "/admin"
    });

    return { success: true, message: "Logged out successfully" };
  } catch (error) {
    console.error("Admin logout error:", error);
    return { success: false, message: "Failed to logout" };
  }
}

// Get dashboard statistics
export async function getAdminStats(): Promise<AdminStats> {
  try {
    await dbConnect();

    const [totalUsers, totalStudents, totalAlumni, totalAdmins, recentUsersRaw] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "student" }),
      User.countDocuments({ role: "alumni" }),
      User.countDocuments({ role: "admin" }),
      User.find({})
        .select("name email role createdAt")
        .sort({ createdAt: -1 })
        .limit(10)
        .lean()
    ]);

    // Serialize the recent users to plain objects
    const recentUsers = recentUsersRaw.map(user => ({
      _id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : null
    }));

    return {
      totalUsers,
      totalStudents,
      totalAlumni,
      totalAdmins,
      recentUsers
    };
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return {
      totalUsers: 0,
      totalStudents: 0,
      totalAlumni: 0,
      totalAdmins: 0,
      recentUsers: []
    };
  }
}

// Get all users with pagination
export async function getAllUsers(page: number = 1, limit: number = 10, search?: string) {
  try {
    await dbConnect();

    const query = search ? {
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } }
      ]
    } : {};

    const [usersRaw, totalCount] = await Promise.all([
      User.find(query)
        .select("-password")
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      User.countDocuments(query)
    ]);

    // Serialize users to plain objects
    const users = usersRaw.map(user => ({
      _id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      profile: user.profile ? {
        bio: user.profile.bio && user.profile.bio.trim() !== '' ? user.profile.bio : undefined,
        phone: user.profile.phone && user.profile.phone.trim() !== '' ? user.profile.phone : undefined,
        location: user.profile.location && user.profile.location.trim() !== '' ? user.profile.location : undefined,
        linkedin: user.profile.linkedin && user.profile.linkedin.trim() !== '' ? user.profile.linkedin : undefined,
        github: user.profile.github && user.profile.github.trim() !== '' ? user.profile.github : undefined,
        website: user.profile.website && user.profile.website.trim() !== '' ? user.profile.website : undefined,
        skills: user.profile.skills || [],
        education: user.profile.education?.map((edu: ProfileEducation) => ({
          institution: edu.institution || '',
          degree: edu.degree || '',
          year: edu.year || '',
          graduationYear: edu.graduationYear || ''
        })) || [],
        experience: user.profile.experience?.map((exp: ProfileExperience) => ({
          company: exp.company || '',
          position: exp.position || '',
          duration: exp.duration || '',
          description: exp.description || '',
          startDate: exp.startDate || '',
          endDate: exp.endDate || ''
        })) || []
      } : {},
      createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : null,
      updatedAt: user.updatedAt ? new Date(user.updatedAt).toISOString() : null
    }));

    return {
      users,
      totalCount,
      totalPages: Math.ceil(totalCount / limit),
      currentPage: page
    };
  } catch (error) {
    console.error("Error fetching users:", error);
    return {
      users: [],
      totalCount: 0,
      totalPages: 0,
      currentPage: 1
    };
  }
}

// Update user role
export async function updateUserRole(userId: string, newRole: "student" | "alumni" | "admin") {
  try {
    // Verify admin session
    const session = await verifyAdminSession();
    if (!session.isValid) {
      return { success: false, message: "Unauthorized" };
    }

    await dbConnect();

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { role: newRole },
      { new: true, select: "-password" }
    );

    if (!updatedUser) {
      return { success: false, message: "User not found" };
    }

    // Serialize the user object
    const serializedUser = {
      _id: String(updatedUser._id),
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      profile: updatedUser.profile ? {
        bio: updatedUser.profile.bio && updatedUser.profile.bio.trim() !== '' ? updatedUser.profile.bio : undefined,
        phone: updatedUser.profile.phone && updatedUser.profile.phone.trim() !== '' ? updatedUser.profile.phone : undefined,
        location: updatedUser.profile.location && updatedUser.profile.location.trim() !== '' ? updatedUser.profile.location : undefined,
        linkedin: updatedUser.profile.linkedin && updatedUser.profile.linkedin.trim() !== '' ? updatedUser.profile.linkedin : undefined,
        github: updatedUser.profile.github && updatedUser.profile.github.trim() !== '' ? updatedUser.profile.github : undefined,
        website: updatedUser.profile.website && updatedUser.profile.website.trim() !== '' ? updatedUser.profile.website : undefined,
        skills: updatedUser.profile.skills || [],
        education: updatedUser.profile.education?.map((edu: ProfileEducation) => ({
          institution: edu.institution || '',
          degree: edu.degree || '',
          year: edu.year || '',
          graduationYear: edu.graduationYear || ''
        })) || [],
        experience: updatedUser.profile.experience?.map((exp: ProfileExperience) => ({
          company: exp.company || '',
          position: exp.position || '',
          duration: exp.duration || '',
          description: exp.description || '',
          startDate: exp.startDate || '',
          endDate: exp.endDate || ''
        })) || []
      } : {},
      createdAt: updatedUser.createdAt ? new Date(updatedUser.createdAt).toISOString() : null,
      updatedAt: updatedUser.updatedAt ? new Date(updatedUser.updatedAt).toISOString() : null
    };

    revalidatePath("/admin/dashboard/users");
    return { success: true, message: "User role updated successfully", user: serializedUser };
  } catch (error) {
    console.error("Error updating user role:", error);
    return { success: false, message: "Failed to update user role" };
  }
}

// Delete user
export async function deleteUser(userId: string) {
  try {
    // Verify admin session
    const session = await verifyAdminSession();
    if (!session.isValid) {
      return { success: false, message: "Unauthorized" };
    }

    await dbConnect();

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
      return { success: false, message: "User not found" };
    }

    revalidatePath("/admin/dashboard/users");
    return { success: true, message: "User deleted successfully" };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { success: false, message: "Failed to delete user" };
  }
}

// Create new user (admin can create users)
export async function createUser(formData: FormData) {
  try {
    // Verify admin session
    const session = await verifyAdminSession();
    if (!session.isValid) {
      return { success: false, message: "Unauthorized" };
    }

    await dbConnect();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const role = formData.get("role") as "student" | "alumni" | "admin";

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return { success: false, message: "User with this email already exists" };
    }

    // Create new user
    const newUser = new User({
      name,
      email,
      password, // Will be hashed by the pre-save middleware
      role
    });

    await newUser.save();

    revalidatePath("/admin/dashboard/users");
    return { success: true, message: "User created successfully" };
  } catch (error) {
    console.error("Error creating user:", error);
    return { success: false, message: "Failed to create user" };
  }
}

// Get user by ID
export async function getUserById(userId: string) {
  try {
    // Verify admin session
    const session = await verifyAdminSession();
    if (!session.isValid) {
      return { success: false, message: "Unauthorized", user: null };
    }

    await dbConnect();

    const user = await User.findById(userId)
      .select("-password")
      .lean();

    if (!user) {
      return { success: false, message: "User not found", user: null };
    }

    // Serialize the user object
    const serializedUser = {
      _id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      profile: user.profile ? {
        bio: user.profile.bio && user.profile.bio.trim() !== '' ? user.profile.bio : undefined,
        phone: user.profile.phone && user.profile.phone.trim() !== '' ? user.profile.phone : undefined,
        location: user.profile.location && user.profile.location.trim() !== '' ? user.profile.location : undefined,
        linkedin: user.profile.linkedin && user.profile.linkedin.trim() !== '' ? user.profile.linkedin : undefined,
        github: user.profile.github && user.profile.github.trim() !== '' ? user.profile.github : undefined,
        website: user.profile.website && user.profile.website.trim() !== '' ? user.profile.website : undefined,
        skills: user.profile.skills || [],
        education: user.profile.education?.map((edu: ProfileEducation) => ({
          institution: edu.institution || '',
          degree: edu.degree || '',
          year: edu.year || '',
          graduationYear: edu.graduationYear || ''
        })) || [],
        experience: user.profile.experience?.map((exp: ProfileExperience) => ({
          company: exp.company || '',
          position: exp.position || '',
          duration: exp.duration || '',
          description: exp.description || '',
          startDate: exp.startDate || '',
          endDate: exp.endDate || ''
        })) || []
      } : {},
      createdAt: user.createdAt ? new Date(user.createdAt).toISOString() : null,
      updatedAt: user.updatedAt ? new Date(user.updatedAt).toISOString() : null
    };

    return { success: true, message: "User found", user: serializedUser };
  } catch (error) {
    console.error("Error fetching user:", error);
    return { success: false, message: "Failed to fetch user", user: null };
  }
}
