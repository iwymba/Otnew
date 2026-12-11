"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { CircleCheck, Send } from "lucide-react";

const interests = [
  { value: "demo", label: "Book a live demo" },
  { value: "trial", label: "Start a free trial" },
  { value: "custom", label: "Custom / white-label solution" },
  { value: "support", label: "Support question" },
];

const inputCls =
  "mt-1.5 block w-full rounded-xl border-0 bg-white px-4 py-3 text-sm text-slate-900 ring-1 ring-slate-200 placeholder:text-slate-400 focus:ring-2 focus:ring-brand-500 focus:outline-none";

export function ContactForm() {
  const params = useSearchParams();
  const initialType = interests.some((i) => i.value === params.get("type")) ? params.get("type")! : "demo";
  const plan = params.get("plan");
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: send the form data to your backend, CRM or email service here.
    // const data = Object.fromEntries(new FormData(e.currentTarget));
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-3xl bg-white p-10 text-center ring-1 ring-slate-200">
        <span className="flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CircleCheck className="size-7" />
        </span>
        <h3 className="mt-5 text-xl font-bold text-slate-900">Thanks — we&apos;ll be in touch shortly.</h3>
        <p className="mt-2 max-w-sm text-slate-600">
          A member of our team will contact you within one business day to arrange your next steps.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 shadow-xl shadow-slate-900/5 ring-1 ring-slate-200 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-slate-700">
          Full name
          <input name="name" required autoComplete="name" className={inputCls} placeholder="Jane Smith" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Work email
          <input name="email" type="email" required autoComplete="email" className={inputCls} placeholder="jane@hotel.com" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Hotel / company
          <input name="company" required autoComplete="organization" className={inputCls} placeholder="Seaview Grand Hotel" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={inputCls} placeholder="+1 555 000 0000" />
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          Number of properties
          <select name="properties" className={inputCls} defaultValue="1">
            <option value="1">1 property</option>
            <option value="2-5">2 – 5 properties</option>
            <option value="6-20">6 – 20 properties</option>
            <option value="20+">20+ properties</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700">
          I&apos;m interested in
          <select name="interest" className={inputCls} defaultValue={initialType}>
            {interests.map((i) => (
              <option key={i.value} value={i.value}>
                {i.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-700 sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={4}
            className={inputCls}
            defaultValue={plan ? `I'd like to start with the ${plan} plan.` : ""}
            placeholder="Tell us about your property and the channels you use today…"
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-600 text-[15px] font-semibold text-white transition hover:bg-brand-700"
      >
        Send request <Send className="size-4" />
      </button>
      <p className="mt-4 text-center text-xs text-slate-500">We reply within one business day. No spam, ever.</p>
    </form>
  );
}
