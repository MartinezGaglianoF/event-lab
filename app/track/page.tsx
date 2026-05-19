"use client";

import { useEffect, useState } from "react";
import {
  type AppEvent,
  clearEvents,
  getEvents,
  trackEvent,
} from "@/lib/events";
import { EventButton } from "@/components/EventButton";

const MOCK_PRODUCT = {
  id: "prod_001",
  name: "Cool T-Shirt",
  price: 29.99,
};

function randomId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function TrackPage() {
  const [events, setEvents] = useState<AppEvent[]>([]);

  useEffect(() => {
    setEvents(getEvents());
    const handler = () => setEvents(getEvents());
    window.addEventListener("event-lab:events-changed", handler);
    return () =>
      window.removeEventListener("event-lab:events-changed", handler);
  }, []);

  const recent = [...events].reverse().slice(0, 10);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Track Events</h1>
      <p className="text-slate-600 mb-8">
        Click the buttons below to simulate user actions. Each click stores a
        typed event in your browser&apos;s localStorage.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <section className="p-6 rounded-lg border border-slate-200 bg-white">
          <h2 className="text-sm font-semibold uppercase text-slate-500 mb-3">
            Product page
          </h2>
          <div className="mb-4">
            <div className="font-semibold">{MOCK_PRODUCT.name}</div>
            <div className="text-slate-600 text-sm">
              ${MOCK_PRODUCT.price.toFixed(2)}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <EventButton
              label="View Product"
              onFire={() =>
                trackEvent("product_view", { productId: MOCK_PRODUCT.id })
              }
            />
            <EventButton
              label="Add to Cart"
              onFire={() =>
                trackEvent("add_to_cart", {
                  productId: MOCK_PRODUCT.id,
                  price: MOCK_PRODUCT.price,
                })
              }
            />
            <EventButton
              label="Purchase"
              variant="primary"
              onFire={() =>
                trackEvent("purchase", {
                  orderId: randomId("ord"),
                  total: MOCK_PRODUCT.price,
                })
              }
            />
          </div>
        </section>

        <section className="p-6 rounded-lg border border-slate-200 bg-white">
          <h2 className="text-sm font-semibold uppercase text-slate-500 mb-3">
            Account
          </h2>
          <p className="text-sm text-slate-600 mb-4">
            Simulate a new user creating an account.
          </p>
          <EventButton
            label="Sign Up"
            variant="primary"
            onFire={() => trackEvent("user_signup", {})}
          />
        </section>
      </div>

      <section className="p-6 rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold uppercase text-slate-500">
            Recent events ({events.length} total)
          </h2>
          <button
            onClick={() => {
              if (confirm("Clear all events?")) clearEvents();
            }}
            className="text-xs text-red-600 hover:text-red-700 underline"
          >
            Reset events
          </button>
        </div>
        {recent.length === 0 ? (
          <p className="text-sm text-slate-500 italic">
            No events yet — click a button above.
          </p>
        ) : (
          <ul className="space-y-2">
            {recent.map((event, i) => (
              <li
                key={`${event.timestamp}-${i}`}
                className="font-mono text-xs flex gap-3 items-start"
              >
                <span className="text-slate-400 shrink-0">
                  {new Date(event.timestamp).toLocaleTimeString()}
                </span>
                <span className="font-semibold text-blue-600">
                  {event.name}
                </span>
                <span className="text-slate-600 truncate">
                  {Object.keys(event.properties).length > 0
                    ? JSON.stringify(event.properties)
                    : ""}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
