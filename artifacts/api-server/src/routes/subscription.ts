import { Router } from "express";
import { db, usersTable } from "@workspace/db";
import { eq, sql } from "drizzle-orm";
import { getUncachableStripeClient } from "../stripeClient";
import { requireUser } from "./users";
import { CreateCheckoutBody } from "@workspace/api-zod";

const router = Router();

router.get("/plans", async (req, res) => {
  try {
    const stripe = await getUncachableStripeClient();
    const products = await stripe.products.list({ active: true, limit: 10 });
    const prices = await stripe.prices.list({ active: true, limit: 20 });

    const plans = products.data
      .map(product => {
        const productPrices = prices.data.filter(p => p.product === product.id && p.recurring);
        return productPrices.map(price => ({
          id: product.id,
          name: product.name,
          description: product.description ?? "",
          priceId: price.id,
          amount: price.unit_amount ?? 0,
          currency: price.currency,
          interval: price.recurring?.interval ?? "month",
          features: (product.metadata?.features ?? "").split(",").filter(Boolean).map((f: string) => f.trim()),
        }));
      })
      .flat()
      .filter(p => p.amount > 0);

    res.json(plans);
  } catch (err: any) {
    res.json([]);
  }
});

router.post("/checkout", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;

  const parsed = CreateCheckoutBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Validation failed" });
    return;
  }

  const { priceId, successUrl, cancelUrl } = parsed.data;

  try {
    const stripe = await getUncachableStripeClient();

    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        metadata: { userId: user.id },
      });
      customerId = customer.id;
      await db.update(usersTable)
        .set({ stripeCustomerId: customerId })
        .where(eq(usersTable.id, user.id));
    }

    const session = await stripe.checkout.sessions.create({
      customer: customerId,
      mode: "subscription",
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: { userId: user.id },
    });

    res.json({ url: session.url });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/portal", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;

  if (!user.stripeCustomerId) {
    res.status(400).json({ error: "No billing account found" });
    return;
  }

  try {
    const stripe = await getUncachableStripeClient();
    const origin = req.headers.origin ?? `https://${process.env.REPLIT_DOMAINS?.split(",")[0]}`;
    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${origin}/settings`,
    });
    res.json({ url: session.url });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
