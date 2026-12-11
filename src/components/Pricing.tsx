"use client";

import { useState } from "react";
import { Check, ArrowRight, Crown } from "lucide-react";
import { Button } from "./ui";
import { plans, customPlan } from "@/lib/site";

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <div>
      {/* Billing toggle */}
      <div className="flex justify-center">
        <div className="inline-flex items-center rounded-full bg-slate-100 p-1 ring-1 ring-slate-200" role="group" aria-label="Billing period">
          {[
            { label: "Monthly", value: false },
            { label: "Yearly", value: true },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => setYearly(opt.value)}
              aria-pressed={yearly === opt.value}
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition ${
                yearly === opt.value ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {opt.label}
              {opt.value && (
                <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700">Save 20%</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Subscription plans */}
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {plans.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          const hl = plan.highlighted;
          return (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl p-8 ${
                hl
                  ? "bg-slate-950 text-white shadow-2xl shadow-brand-900/30 ring-2 ring-brand-500 lg:-my-4 lg:py-12"
                  : "bg-white ring-1 ring-slate-200"
              }`}
            >
              {hl && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-brand-500 to-[#6d5dfc] px-4 py-1 text-xs font-bold text-white">
                  Most popular
                </span>
              )}
              <h3 className={`text-lg font-bold ${hl ? "text-white" : "text-slate-900"}`}>{plan.name}</h3>
              <p className={`mt-1.5 text-sm ${hl ? "text-slate-400" : "text-slate-600"}`}>{plan.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold tracking-tight">${price}</span>
              </div>
              <p className={`mt-1 text-sm ${hl ? "text-slate-400" : "text-slate-500"}`}>
                {plan.unit}
                {yearly ? ", billed yearly" : ""}
              </p>
              <Button
                href={`/contact?type=trial&plan=${encodeURIComponent(plan.name)}`}
                variant={hl ? "white" : "primary"}
                size="lg"
                className="mt-8 w-full"
              >
                {plan.cta}
              </Button>
              <ul className="mt-8 space-y-3 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className={`mt-0.5 size-4 shrink-0 ${hl ? "text-brand-300" : "text-brand-600"}`} strokeWidth={3} />
                    <span className={hl ? "text-slate-200" : "text-slate-700"}>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Custom / white-label */}
      <div
        id="custom"
        className="relative mt-10 scroll-mt-28 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-[#6d5dfc] p-8 text-white sm:p-12"
      >
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase ring-1 ring-white/20">
              <Crown className="size-3.5" /> Enterprise
            </span>
            <h3 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{customPlan.name}</h3>
            <p className="mt-3 max-w-xl text-brand-100">{customPlan.description}</p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold">Custom pricing</span>
              <span className="text-sm text-brand-100">· setup + subscription or licence</span>
            </div>
            <Button href="/contact?type=custom" variant="white" size="lg" className="mt-8">
              Talk to sales <ArrowRight className="size-4" />
            </Button>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {customPlan.features.map((f) => (
              <li key={f} className="flex items-start gap-3 rounded-xl bg-white/10 p-3 text-sm ring-1 ring-white/15">
                <Check className="mt-0.5 size-4 shrink-0" strokeWidth={3} />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
