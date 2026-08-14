import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: {
        clerkId: userId,
      },
      include: {
        membership: true,
      },
    });

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    console.error("GET /api/profile error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Database error",
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const clerkUser = await currentUser();

    if (!clerkUser) {
      return NextResponse.json(
        { success: false, error: "Clerk user not found" },
        { status: 404 }
      );
    }

    const body = await request.json();

    const {
      membership,
      goal,
      level,
      preference,
    } = body;

    const email =
      clerkUser.emailAddresses[0]?.emailAddress ?? "";

    const name =
      `${clerkUser.firstName ?? ""} ${
        clerkUser.lastName ?? ""
      }`.trim() || "Member";

    const user = await prisma.user.upsert({
      where: {
        clerkId: userId,
      },
      update: {
        name,
        email,
      },
      create: {
        clerkId: userId,
        name,
        email,
      },
    });

    const savedMembership =
      await prisma.membership.upsert({
        where: {
          userId: user.id,
        },
        update: {
          plan: membership,
          fitnessGoal: goal,
          experienceLevel: level,
          workoutPreference: preference,
        },
        create: {
          userId: user.id,
          plan: membership,
          fitnessGoal: goal,
          experienceLevel: level,
          workoutPreference: preference,
        },
      });

    return NextResponse.json({
      success: true,
      user,
      membership: savedMembership,
    });
  } catch (error) {
    console.error("POST /api/profile error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to save profile",
      },
      { status: 500 }
    );
  }
}