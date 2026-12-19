import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const { name, email, password, role } = await request.json();

    // if (name.length < 6 || !name.trim() || password.length < 6) {
    //   return NextResponse.json(
    //     {
    //       message: "Invalid name, password",
    //     },
    //     {
    //       status: 400,
    //     },
    //   );
    // }

    await connectDB();

    console.log("connect")

    const normalizeEmail = email;
    console.log("Email Check")
    const existingUser = await User.findOne({
      email: normalizeEmail,
    });

    if (existingUser) {
      return NextResponse.json(
        {
          message: "Email Already Exist",
        },
        {
          status: 409,
        },
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.insertOne({
      name,
      email: normalizeEmail,
      password: hashedPassword,
      role,
    });

    return Response.json(
      {
        message: "User registered successfully",
      },
      { status: 201 },
    );
  } catch (error) {
    if (error.code == 11000) {
      return Response.json(
        { message: "Email already registered" },
        { status: 409 },
      );
    }
    return Response.json({ message: "Registration failed", error: error.message }, { status: 500 });
  }
}
