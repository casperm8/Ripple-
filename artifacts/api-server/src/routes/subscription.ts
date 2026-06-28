import { Router } from "express";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireUser } from "./users";

const router = Router();

const HARDCODED_PLANS = [
  {
    id: "prod_pro_monthly",
    name: "Pro Plan",
    description: "Unlimited code posts, unlimited daily claims, and no ads.",
    priceId: "price_pro_monthly",
    amount: 999,
    currency: "usd",
    interval: "month",
    features: [
      "Unlimited code posts",
      "Unlimited daily code claims",
      "No ads",
      "Priority support",
    ],
  },
  {
    id: "prod_pro_yearly",
    name: "Pro Plan (Annual)",
    description: "Unlimited code posts, unlimited daily claims, and no ads — billed yearly.",
    priceId: "price_pro_yearly",
    amount: 7999,
    currency: "usd",
    interval: "year",
    features: [
      "Unlimited code posts",
      "Unlimited daily code claims",
      "No ads",
      "Priority support",
      "Save 33% vs monthly",
    ],
  },
];

router.get("/plans", async (req, res) => {
  res.json(HARDCODED_PLANS);
});

router.post("/checkout", async (req, res) => {
  res.status(503).json({
    error: "Payments are not yet configured. Connect Stripe to enable subscriptions.",
  });
});

router.post("/portal", async (req, res) => {
  res.status(503).json({
    error: "Billing portal is not yet configured. Connect Stripe to manage subscriptions.",
  });
});

export default router;
