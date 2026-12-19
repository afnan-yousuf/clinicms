import { generateToken } from "@/lib/jwt";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 },
      );
    }

    await connectDB();

    console.log("DB")

    const user = await User.findOne({
      email: email,
    }).select("+password");

    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 },
      );
    }

    console.log(user.password)

    const isValid = await bcrypt.compare(password, user.password);
    console.log(isValid)
    if (!isValid) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 },
      );
    }

    
        console.log("valid")

    const token = await generateToken(user);

    const response = NextResponse.json({
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 1,
    });

    return response;
  } catch (error) {
    return NextResponse.json({ message: "Login failed", error: error.message }, { status: 500 });
  }
}
