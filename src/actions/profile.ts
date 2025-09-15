"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import User from "@/lib/user.model";
import dbConnect from "@/lib/mongoose";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export interface ProfileUpdateData {
  name: string;
  email: string;
  bio?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  website?: string;
  skills?: string[];
  education?: {
    institution: string;
    degree: string;
    year: string;
  }[];
  experience?: {
    company: string;
    position: string;
    duration: string;
    description: string;
  }[];
}

export async function updateProfile(formData: FormData) {
  try {
    await dbConnect();

    // Get user from token
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const userId = decoded.userId;

    // Extract form data
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const bio = formData.get("bio") as string;
    const phone = formData.get("phone") as string;
    const location = formData.get("location") as string;
    const linkedin = formData.get("linkedin") as string;
    const github = formData.get("github") as string;
    const website = formData.get("website") as string;

    // Parse skills (comma-separated)
    const skillsString = formData.get("skills") as string;
    const skills = skillsString ? skillsString.split(",").map(skill => skill.trim()) : [];

    // Get current user to preserve education and experience
    const currentUser = await User.findById(userId);
    if (!currentUser) {
      throw new Error("User not found");
    }

    // Update user profile while preserving education and experience
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name,
        email,
        profile: {
          bio,
          phone,
          location,
          linkedin,
          github,
          website,
          skills,
          // Preserve existing education and experience
          education: currentUser.profile?.education || [],
          experience: currentUser.profile?.experience || [],
        },
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      throw new Error("User not found");
    }

    revalidatePath("/dashboard/profile");
    return { success: true, message: "Profile updated successfully" };
  } catch (error) {
    console.error("Error updating profile:", error);
    return { success: false, message: "Failed to update profile" };
  }
}

export async function addEducation(formData: FormData) {
  try {
    await dbConnect();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const userId = decoded.userId;

    const institution = formData.get("institution") as string;
    const degree = formData.get("degree") as string;
    const year = formData.get("year") as string;

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }
    
    if (!user.profile) {
      user.profile = {};
    }
    if (!user.profile.education) {
      user.profile.education = [];
    }

    user.profile.education.push({ institution, degree, year });
    await user.save();

    revalidatePath("/dashboard/profile");
    return { success: true, message: "Education added successfully" };
  } catch (error) {
    console.error("Error adding education:", error);
    return { success: false, message: "Failed to add education" };
  }
}

export async function addExperience(formData: FormData) {
  try {
    await dbConnect();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const userId = decoded.userId;

    const company = formData.get("company") as string;
    const position = formData.get("position") as string;
    const duration = formData.get("duration") as string;
    const description = formData.get("description") as string;

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    if (!user.profile) {
      user.profile = {};
    }
    if (!user.profile.experience) {
      user.profile.experience = [];
    }

    user.profile.experience.push({ company, position, duration, description });
    await user.save();

    revalidatePath("/dashboard/profile");
    return { success: true, message: "Experience added successfully" };
  } catch (error) {
    console.error("Error adding experience:", error);
    return { success: false, message: "Failed to add experience" };
  }
}

export async function deleteEducation(index: number) {
  try {
    await dbConnect();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const userId = decoded.userId;

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    if (user.profile?.education) {
      user.profile.education.splice(index, 1);
      await user.save();
    }

    revalidatePath("/dashboard/profile");
    return { success: true, message: "Education deleted successfully" };
  } catch (error) {
    console.error("Error deleting education:", error);
    return { success: false, message: "Failed to delete education" };
  }
}

export async function deleteExperience(index: number) {
  try {
    await dbConnect();

    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      redirect("/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const userId = decoded.userId;

    const user = await User.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    if (user.profile?.experience) {
      user.profile.experience.splice(index, 1);
      await user.save();
    }

    revalidatePath("/dashboard/profile");
    return { success: true, message: "Experience deleted successfully" };
  } catch (error) {
    console.error("Error deleting experience:", error);
    return { success: false, message: "Failed to delete experience" };
  }
}
