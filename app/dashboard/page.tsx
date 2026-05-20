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
  const [chartDays, setChartDays] = useState<7 | 30 | 365>(7);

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
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold uppercase text-slate-500">
              Events per day
            </h2>
            <div className="flex gap-2">
              {([7, 30, 365] as const).map((days) => (
                <button
                  key={days}
                  onClick={() => setChartDays(days)}
                  className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                    chartDays === days
                      ? "bg-blue-600 text-white"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300"
                  }`}
                >
                  {days === 7 ? "7d" : days === 30 ? "30d" : "1y"}
                </button>
              ))}
            </div>
          </div>
          <EventsOverTimeChart events={events} days={chartDays} />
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
