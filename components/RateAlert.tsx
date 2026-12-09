"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

const ENDPOINT = process.env.NEXT_PUBLIC_SIGNUP_ENDPOINT || "";

function icsBlob(): Blob {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//MileageRate2027//Rate alert//EN",
    "BEGIN:VEVENT",
    "UID:mr2027-rate-alert@" + "mileagerate2027",
    "DTSTAMP:20261209T000000Z",
    "DTSTART;VALUE=DATE:20261215",
    "DTEND;VALUE=DATE:20261216",
    "SUMMARY:Check the new IRS mileage rate",
    `DESCRIPTION:The IRS usually announces the next year's standard mileage rate in mid-December. Open ${SITE.url}/irs-mileage-rate-2027/ — it is updated the same day.`,
    "URL:" + SITE.url + "/irs-mileage-rate-2027/",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
}

export default function RateAlert() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  function downloadIcs() {
    const url = URL.createObjectURL(icsBlob());
    const a = document.createElement("a");
    a.href = url;
    a.download = "2027-mileage-rate-reminder.ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  async function subscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setState("error");
      setMessage("That email address does not look right.");
      return;
    }
    if (!ENDPOINT) {
      setState("error");
      setMessage("The mailing list is not connected yet, so nothing was saved. Use the calendar reminder below — it works today.");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source: "mileagerate2027", topic: "2027-rate-announcement" }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("done");
      setMessage("You are on the list. One email when the IRS publishes, nothing else.");
      setEmail("");
    } catch {
      setState("error");
      setMessage("Could not save your email just now. Try the calendar reminder below.");
    }
  }

  return (
    <section aria-labelledby="alert-heading" className="no-print mt-10 overflow-hidden rounded-2xl bg-road text-white">
      <div className="p-5 sm:p-6">
        <h2 id="alert-heading" className="text-xl font-bold sm:text-2xl">
          Get told the day the 2027 rate drops
        </h2>
        <p className="mt-1 text-sm text-white/75">
          No newsletter, no sales pitch. One message when the IRS publishes, plus the rate itself.
        </p>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label className="sr-only" htmlFor="alert-email">
            Email address
          </label>
          <input
            id="alert-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") subscribe(e);
            }}
            placeholder={ENDPOINT ? "you@example.com" : "Email alerts not connected yet"}
            disabled={!ENDPOINT}
            className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-base text-white placeholder:text-white/50 disabled:cursor-not-allowed disabled:opacity-60 sm:max-w-xs"
          />
          <button
            type="button"
            onClick={subscribe}
            disabled={!ENDPOINT || state === "sending"}
            className="rounded-xl bg-white px-5 py-3 text-base font-semibold text-road transition hover:bg-brand-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {state === "sending" ? "Saving…" : "Email me"}
          </button>
        </div>

        {message ? (
          <p role="status" className={`mt-2 text-sm ${state === "done" ? "text-brand-200" : "text-amber-200"}`}>
            {message}
          </p>
        ) : null}

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-sm">
          <button type="button" onClick={downloadIcs} className="font-semibold underline underline-offset-4 hover:text-brand-200">
            Add a calendar reminder (.ics)
          </button>
          <a className="font-semibold underline underline-offset-4 hover:text-brand-200" href="/feed.xml">
            RSS feed
          </a>
          <a className="font-semibold underline underline-offset-4 hover:text-brand-200" href="/irs-mileage-rate-2027/">
            What we know so far
          </a>
        </div>
        {!ENDPOINT ? (
          <p className="mt-3 text-xs text-white/75">
            Email collection is switched off until our list provider is connected — we would rather offer the
            calendar reminder than collect an address we cannot use. The page itself is updated the day the IRS
            publishes.
          </p>
        ) : null}
      </div>
    </section>
  );
}
