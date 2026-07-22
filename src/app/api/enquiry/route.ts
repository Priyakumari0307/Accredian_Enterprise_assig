import { NextRequest, NextResponse } from "next/server";
import { addSubmission, getSubmissions } from "@/lib/db";

export async function GET() {
  try {
    const list = getSubmissions();
    return NextResponse.json({ success: true, data: list });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch submissions" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, companyName, domain, candidates, deliveryMode, location } = body;

    // Server-side validation
    const errors: Record<string, string> = {};

    if (!name || typeof name !== "string" || name.trim() === "") {
      errors.name = "Name is required";
    }
    if (!email || typeof email !== "string" || !email.includes("@")) {
      errors.email = "A valid email is required";
    }
    if (!phone || typeof phone !== "string" || phone.trim() === "") {
      errors.phone = "Contact number is required";
    }
    if (!companyName || typeof companyName !== "string" || companyName.trim() === "") {
      errors.companyName = "Company name is required";
    }
    if (!domain || typeof domain !== "string" || domain.trim() === "") {
      errors.domain = "Domain specialization is required";
    }
    
    const parsedCandidates = parseInt(candidates, 10);
    if (isNaN(parsedCandidates) || parsedCandidates <= 0) {
      errors.candidates = "Number of candidates must be a positive number";
    }
    
    if (!deliveryMode || (deliveryMode !== "Online" && deliveryMode !== "Offline")) {
      errors.deliveryMode = "Mode of delivery must be 'Online' or 'Offline'";
    }
    if (!location || typeof location !== "string" || location.trim() === "") {
      errors.location = "Location is required";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json({ success: false, errors }, { status: 400 });
    }

    // Add to in-memory db
    const submission = addSubmission({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      companyName: companyName.trim(),
      domain: domain.trim(),
      candidates: parsedCandidates,
      deliveryMode: deliveryMode as "Online" | "Offline",
      location: location.trim(),
    });

    return NextResponse.json({ success: true, data: submission });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
