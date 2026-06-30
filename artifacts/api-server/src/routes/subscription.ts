import { Router } from "express";
import { requireUser } from "./users";
import { storage } from "../storage";
import { stripeService } from "../stripeService";

const router = Router();

router.get("/plans", async (_req, res) => {
  const rows = await storage.listProductsWithPrices();

  const productsMap = new Map<string, any>();
  for (const row of rows as any[]) {
    if (!productsMap.has(row.product_id)) {
      productsMap.set(row.product_id, {
        id: row.product_id,
        name: row.product_name,
        description: row.product_description,
        prices: [],
      });
    }
    if (row.price_id) {
      productsMap.get(row.product_id).prices.push({
        id: row.price_id,
        unitAmount: row.unit_amount,
        currency: row.currency,
        recurring: row.recurring,
      });
    }
  }

  res.json(Array.from(productsMap.values()));
});

router.get("/status", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;

  const subscription = user.stripeSubscriptionId
    ? await storage.getSubscription(user.stripeSubscriptionId)
    : null;

  res.json({
    tier: user.tier,
    subscription: subscription
      ? {
          id: subscription.id,
          status: subscription.status,
          currentPeriodEnd: subscription.current_period_end,
        }
      : null,
  });
});

router.post("/checkout", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;

  const { priceId } = req.body as { priceId?: string };
  if (!priceId) {
    res.status(400).json({ error: "priceId is required" });
    return;
  }

  let customerId = user.stripeCustomerId;
  if (!customerId) {
    const customer = await stripeService.createCustomer(user.email, user.id);
    await storage.updateUserStripeInfo(user.id, { stripeCustomerId: customer.id });
    customerId = customer.id;
  }

  const host = `${req.protocol}://${req.get("host")}`;
  const session = await stripeService.createCheckoutSession(
    customerId,
    priceId,
    `${host}/checkout/success`,
    `${host}/checkout/cancel`
  );

  res.json({ url: session.url });
});

router.post("/portal", async (req, res) => {
  const user = await requireUser(req, res);
  if (!user) return;

  if (!user.stripeCustomerId) {
    res.status(400).json({ error: "No billing account found. Subscribe first." });
    return;
  }

  const host = `${req.protocol}://${req.get("host")}`;
  const session = await stripeService.createCustomerPortalSession(
    user.stripeCustomerId,
    `${host}/`
  );

  res.json({ url: session.url });
});

export default router;
