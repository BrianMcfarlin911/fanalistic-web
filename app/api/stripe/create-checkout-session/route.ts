import Stripe from "stripe";

export const runtime = "nodejs"; // Stripe SDK requires Node runtime

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2025-10-29.clover",
});

export async function POST() {
  try {
    const priceId = "price_1SgtLfBDriRkHryth3Jh4fGQ"; // Gallery Pass ($5 / 30 days)

    const appBaseUrl =
      process.env.APP_BASE_URL?.replace(/\/$/, "") || "http://localhost:3000";

    if (!process.env.STRIPE_SECRET_KEY) {
      return new Response("Missing STRIPE_SECRET_KEY env var", { status: 500 });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${appBaseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appBaseUrl}/unlock-gallery`,
      metadata: {
        type: "gallery_pass",
      },
    });

    return Response.json({ url: session.url });
  } catch (err: any) {
    return new Response(err?.message ?? "Failed to create checkout session", {
      status: 500,
    });
  }
}
