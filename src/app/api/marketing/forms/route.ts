import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

const WEBHOOK_URL =
  process.env.APPS_SCRIPT_WEBHOOK_URL ||
  "";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { formType, name, email, phone, company, industry, clients, volume } = body;

    if (!formType || !name || !email || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const effectiveFormType =
      formType === "ENGINEERING_CONSULTATION" || formType === "ENGINEER"
        ? "ENGINEER"
        : formType;

    if (
      effectiveFormType !== "DEMO_CALL" &&
      effectiveFormType !== "PARTNER_APP" &&
      effectiveFormType !== "ENGINEER"
    ) {
      return NextResponse.json({ error: "Invalid form type" }, { status: 400 });
    }

    // 1. Save to database
    const formSubmission = await prisma.formSubmission.create({
      data: {
        formType: effectiveFormType,
        name,
        email,
        phone,
        company,
        industry,
        clients,
        volume,
      },
    });

    try {
      await prisma.systemEvent.create({
        data: {
          type: "FORM_INFO",
          title:
            effectiveFormType === "ENGINEER"
              ? "New Engineering Consultation Request"
              : effectiveFormType === "DEMO_CALL"
              ? "New Demo Form"
              : "New Partner Form",
          message: `${name} (${email}) submitted the ${effectiveFormType.replace("_", " ").toLowerCase()}.`,
        },
      });
    } catch (e) {
      console.error("Failed to log system event", e);
    }

    const host = req.headers.get("host") || "";
    let branding = undefined;
    if (host) {
      try {
        const domainRecord = await prisma.whiteLabelDomain.findFirst({
          where: { domain: host, status: "ACTIVE" },
        });
        if (domainRecord) {
          branding = {
            companyName: domainRecord.companyName,
            supportEmail: domainRecord.supportEmail,
            supportPhone: domainRecord.supportPhone,
            domain: domainRecord.domain,
          };
        }
      } catch (err) {
        console.warn("Could not fetch branding for webhook:", err);
      }
    }

    // 2. Send emails via Google Apps Script webhook
    const webhookPayload = {
      type:
        effectiveFormType === "ENGINEER"
          ? "engineering_consultation_submit"
          : effectiveFormType === "DEMO_CALL"
          ? "demo_call_submit"
          : "partner_app_submit",
      name,
      email,
      phone,
      company: company || "",
      industry: industry || "",
      clients: clients || "",
      volume: volume || "",
      requirement: clients || "",
      timeline: volume || "",
      branding: branding,
    };

    if (WEBHOOK_URL) {
      try {
        const webhookRes = await fetch(WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(webhookPayload),
          signal: AbortSignal.timeout(12000),
        });
        const webhookText = await webhookRes.text();
        console.log("[forms] Webhook response:", webhookText);
      } catch (webhookErr) {
        // Email failure should NOT block the user's form submission response
        console.error("[forms] Webhook email failed:", webhookErr);
      }
    }

    return NextResponse.json({ success: true, id: formSubmission.id });
  } catch (error) {
    console.error("Form submission error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
