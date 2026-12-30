import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "@/lib/prisma";

const JWT_SECRET = process.env.JWT_SECRET || "propnex_secret_jwt_key_2026_key";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    let decoded: any;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return NextResponse.json({ message: "Invalid token" }, { status: 401 });
    }

    const userId = decoded.sub || decoded.id;
    if (!userId) {
      return NextResponse.json({ message: "Invalid token payload" }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Find the latest pending approval for this user
    let pending = await prisma.pendingApproval.findFirst({
      where: { email: user.email },
      orderBy: { createdAt: 'desc' }
    });

    if (!pending) {
       // Create it if it doesn't exist so we can track remindedAt
       pending = await prisma.pendingApproval.create({
         data: { email: user.email }
       });
    }

    // Check 24-hour block perfectly
    if (pending.remindedAt) {
       const timeSince = Date.now() - pending.remindedAt.getTime();
       if (timeSince < 24 * 60 * 60 * 1000) {
          return NextResponse.json({ error: "24h_lock", message: "You can only send a reminder once every 24 hours." }, { status: 429 });
       }
    }

    // Update remindedAt in the database perfectly
    await prisma.pendingApproval.update({
       where: { id: pending.id },
       data: { remindedAt: new Date() }
    });

    const host = req.headers.get("host") || "";
    let branding = undefined;
    if (host) {
      try {
        const domainRecord = await prisma.whiteLabelDomain.findFirst({
          where: { domain: host, status: "ACTIVE" }
        });
        if (domainRecord) {
          branding = {
            companyName: domainRecord.companyName,
            supportEmail: domainRecord.supportEmail,
            supportPhone: domainRecord.supportPhone,
            domain: domainRecord.domain
          };
        }
      } catch (err) {
        console.warn("Could not fetch branding for webhook:", err);
      }
    }

    // Trigger Google Apps Script Webhook
    const WEBHOOK_URL = process.env.APPS_SCRIPT_WEBHOOK_URL || process.env.GOOGLE_APPS_SCRIPT_URL || process.env.GOOGLE_SCRIPT_WEBHOOK_URL || "";
    
    try {
      if (WEBHOOK_URL) await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "reminder_approval",
          name: `${user.firstName || ""} ${user.lastName || ""}`.trim() || "User",
          email: user.email,
          branding: branding,
        }),
      });
    } catch (webhookErr) {
      console.error("Webhook failed to send reminder_approval email:", webhookErr);
    }

    // TODO: Ideally we should create a Notification record for the admin, but it requires a companyId.
    // The Admin panel will just show these recently reminded approvals at the top.

    return NextResponse.json({ success: true, message: "Reminder sent successfully" });
  } catch (err: any) {
    console.error("POST /api/users/remind-admin failed:", err);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
