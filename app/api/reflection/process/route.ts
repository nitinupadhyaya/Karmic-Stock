import { NextRequest, NextResponse } from "next/server";
import { processReflection } from "@/lib/reflection/processReflection";

export async function POST(req: NextRequest) {
  try {
    //--------------------------------------------------
    // Read request
    //--------------------------------------------------

    const { sessionId } = await req.json();

    if (!sessionId) {
      return NextResponse.json(
        {
          success: false,
          error: "Missing sessionId.",
        },
        { status: 400 }
      );
    }

    console.log("==================================");
    console.log("Processing reflection:", sessionId);

    //--------------------------------------------------
    // Run reflection pipeline
    //--------------------------------------------------

    const result = await processReflection(sessionId);

    console.log("Reflection processing complete.");

    //--------------------------------------------------
    // Return result
    //--------------------------------------------------

    return NextResponse.json({
      success: true,
      result,
    });
  } catch (error) {
    console.error("Reflection processing failed:");
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "Unknown processing error.",
      },
      {
        status: 500,
      }
    );
  }
}