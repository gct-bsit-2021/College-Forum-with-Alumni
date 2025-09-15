import { NextRequest, NextResponse } from "next/server";
import { verifyAdminSession, getAllUsers } from "@/actions/admin";

export async function GET(request: NextRequest) {
  try {
    // Verify admin session
    const session = await verifyAdminSession();
    if (!session.isValid) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");
    const search = searchParams.get("search") || undefined;

    // Get users
    const result = await getAllUsers(page, limit, search);

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Admin users API error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
