import { getStripeSync } from "./stripeClient";
import { storage } from "./storage";
import { logger } from "./lib/logger";

export class WebhookHandlers {
  static async processWebhook(payload: Buffer, signature: string): Promise<void> {
    if (!Buffer.isBuffer(payload)) {
      throw new Error(
        "STRIPE WEBHOOK ERROR: Payload must be a Buffer. " +
          "This usually means express.json() parsed the body before reaching this handler."
      );
    }

    const sync = await getStripeSync();
    await sync.processWebhook(payload, signature);

    const event = JSON.parse(payload.toString());

    switch (event.type) {
      case "customer.subscription.created":
      case "customer.subscription.updated": {
        const sub = event.data.object;
        const isActive = sub.status === "active" || sub.status === "trialing";
        await storage.updateUserTierByCustomerId(
          sub.customer,
          isActive ? "pro" : "free",
          isActive ? sub.id : undefined
        );
        logger.info({ customerId: sub.customer, status: sub.status }, "Subscription updated");
        break;
      }
      case "customer.subscription.deleted": {
        const sub = event.data.object;
        await storage.updateUserTierByCustomerId(sub.customer, "free");
        logger.info({ customerId: sub.customer }, "Subscription deleted — reverted to free");
        break;
      }
      default:
        break;
    }
  }
}
