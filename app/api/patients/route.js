import { connectDB } from "@/lib/db";
import Patient from "@/models/Patient";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();
    const Patients = await Patient.find();
    return NextResponse.json({
        success: true,
        data: Patients
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch Patients",
      },
      { status: 500 },
    );
  }
}


export async function POST(request){

   try {
    await connectDB();
    
    const body = await request.json();

    const pateint = await Patient.insertOne(body);
   
    return NextResponse.json({
        success: true,
        message: "Student Created",
        data: pateint
    })
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch Patients",
      },
      { status: 500 },
    );
  }
}
