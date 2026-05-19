"use client";

import { useEffect, useState } from "react";
import { type AppEvent, getEvents } from "@/lib/events";
import { MetricCard } from "@/components/MetricCard";
import { EventsByTypeChart } from "@/components/EventsByTypeChart";
import { EventsOverTimeChart } from "@/components/EventsOverTimeChart";
import { RecentEventsTable } from "@/components/RecentEventsTable";

const DAY_MS = 24 * 60 * 60 * 1000;

export default function DashboardPage() {
  const [events, setEvents] = useState<AppEvent[]>([]);

  useEffect(() => {
    setEvents(getEvents());
    const handler = () => setEvents(getEvents());
    window.addEventListener("event-lab:events-changed", handler);
    return () =>
      window.removeEventListener("event-lab:events-changed", handler);
  }, []);

  const now = Date.now();
  const uniqueTypes = new Set(events.map((e) => e.name)).size;
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const eventsToday = events.filter(
    (e) => e.timestamp >= startOfToday.getTime(),
  ).length;
  const eventsLast7Days = events.filter(
    (e) => e.timestamp >= now - 7 * DAY_MS,
  ).length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
      <p className="text-slate-600 mb-8">
        Metrics and charts computed from events in your browser.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <MetricCard label="Total events" value={events.length} />
        <MetricCard label="Unique event types" value={uniqueTypes} />
        <MetricCard label="Events today" value={eventsToday} />
        <MetricCard
          label="Last 7 days"
          value={eventsLast7Days}
          hint="rolling window"
        />
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <section className="p-6 rounded-lg border border-slate-200 bg-white">
          <h2 className="text-sm font-semibold uppercase text-slate-500 mb-4">
            Events by type
          </h2>
          <EventsByTypeChart events={events} />
        </section>
        <section className="p-6 rounded-lg border border-slate-200 bg-white">
          <h2 className="text-sm font-semibold uppercase text-slate-500 mb-4">
            Events per day (last 14)
          </h2>
          <EventsOverTimeChart events={events} />
        </section>
      </div>

      <section className="p-6 rounded-lg border border-slate-200 bg-white">
        <h2 className="text-sm font-semibold uppercase text-slate-500 mb-4">
          Recent events
        </h2>
        <RecentEventsTable events={events} />
      </section>
    </div>
  );
}
