import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

export const runtime = "nodejs";

// IMPORTANT: Stripe webhooks require the raw request body.
async function getRawBody(req: Request) {
  return await req.text();
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2025-10-29.clover",
});

function supabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY as string;

  if (!url) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL");
  if (!serviceKey) throw new Error("Missing SUPABASE_SERVICE_ROLE_KEY");

  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}

export async function POST(req: Request) {
  try {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET as string;
    if (!webhookSecret) {
      return new Response("Missing STRIPE_WEBHOOK_SECRET env var", { status: 500 });
    }

    const sig = req.headers.get("stripe-signature");
    if (!sig) return new Response("Missing stripe-signature header", { status: 400 });

    const rawBody = await getRawBody(req);

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
    } catch (err: any) {
      return new Response(`Webhook signature verification failed: ${err?.message}`, { status: 400 });
    }

    // We only need this event for Gallery Pass MVP
    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;

      // Only handle our gallery pass checkouts (we set metadata in checkout creation)
      const type = session?.metadata?.type;
      if (type !== "gallery_pass") {
        return new Response("Ignored: not a gallery_pass session", { status: 200 });
      }

      // Stripe collects email at checkout (even if user isn't logged in)
      const email =
        session.customer_details?.email ||
        (typeof session.customer_email === "string" ? session.customer_email : null);

      if (!email) {
        return new Response("No customer email on session", { status: 400 });
      }

      // 30 day access from now
      const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();

      const sb = supabaseAdmin();

      // Store passes by email (simple, works before login/auth is wired)
      const { error } = await sb
        .from("gallery_passes")
        .upsert({ email, expires_at: expiresAt }, { onConflict: "email" });

      if (error) {
        return new Response(`Supabase upsert failed: ${error.message}`, { status: 500 });
      }
    }

    return new Response("ok", { status: 200 });
  } catch (err: any) {
    return new Response(err?.message ?? "Webhook handler failed", { status: 500 });
  }
}