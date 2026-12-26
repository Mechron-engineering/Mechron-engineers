import { NextRequest, NextResponse } from "next/server";

interface ContactSubmission {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectLocation: string;
  projectDescription: string;
  attachmentName?: string;
  attachmentSizeBytes?: number;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ContactSubmission>;

    const fullName = (body.fullName ?? "").trim();
    const companyName = (body.companyName ?? "").trim();
    const email = (body.email ?? "").trim();
    const phone = (body.phone ?? "").trim();
    const serviceRequired = (body.serviceRequired ?? "").trim();
    const projectLocation = (body.projectLocation ?? "").trim();
    const projectDescription = (body.projectDescription ?? "").trim();

    if (
      !fullName ||
      !companyName ||
      !email ||
      !phone ||
      !serviceRequired ||
      !projectLocation ||
      !projectDescription
    ) {
      return NextResponse.json(
        {
          delivered: false,
          error: "Please complete all required enquiry fields.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        {
          delivered: false,
          error: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Check whether an external submission webhook or mail service is configured.
    // Never falsely claim an enquiry was emailed/delivered if no backend transport is active.
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const upstream = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          serviceRequired,
          projectLocation,
          projectDescription,
          attachmentName: body.attachmentName || null,
          attachmentSizeBytes: body.attachmentSizeBytes || null,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!upstream.ok) {
        return NextResponse.json(
          {
            delivered: false,
            error:
              "Configured backend webhook rejected the submission. Please use direct email instead.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          delivered: true,
          message: "Your enquiry has been transmitted to Mechron Engineers.",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        delivered: false,
        backendConfigured: false,
        message:
          "Enquiry fields validated, but direct automated email delivery is not yet connected to a backend mail service. Use the direct email or copy summary option below.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        delivered: false,
        error: "Invalid request payload.",
      },
      { status: 400 }
    );
  }
}
