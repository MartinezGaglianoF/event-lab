export type UserSignupEvent = {
  name: "user_signup";
  timestamp: number;
  properties: Record<string, never>;
};

export type AddToCartEvent = {
  name: "add_to_cart";
  timestamp: number;
  properties: {
    productId: string;
    price: number;
  };
};

export type PurchaseEvent = {
  name: "purchase";
  timestamp: number;
  properties: {
    orderId: string;
    total: number;
  };
};

export type ProductViewEvent = {
  name: "product_view";
  timestamp: number;
  properties: {
    productId: string;
  };
};

export type AppEvent =
  | UserSignupEvent
  | AddToCartEvent
  | PurchaseEvent
  | ProductViewEvent;

export type EventName = AppEvent["name"];

const STORAGE_KEY = "event-lab.events";

export function trackEvent<E extends AppEvent>(
  name: E["name"],
  properties: E["properties"],
): void {
  if (typeof window === "undefined") return;
  const event = { name, timestamp: Date.now(), properties } as AppEvent;
  const existing = getEvents();
  const updated = [...existing, event];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent("event-lab:events-changed"));
}

export function getEvents(): AppEvent[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as AppEvent[];
  } catch {
    return [];
  }
}

export function clearEvents(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent("event-lab:events-changed"));
}
