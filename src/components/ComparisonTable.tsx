import { Check, Minus } from "lucide-react";
import { comparison, plans, customPlan } from "@/lib/site";

const headers = [...plans.map((p) => p.name), "Custom"];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <Check className="mx-auto size-5 text-brand-600" strokeWidth={2.5} aria-label="Included" />;
  if (value === false) return <Minus className="mx-auto size-5 text-slate-300" aria-label="Not included" />;
  return <span className="text-sm font-medium text-slate-700">{value}</span>;
}

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto rounded-3xl ring-1 ring-slate-200">
      <table className="w-full min-w-[720px] border-collapse bg-white text-left">
        <caption className="sr-only">Plan comparison including {customPlan.name}</caption>
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="w-[34%] px-6 py-5 text-sm font-semibold text-slate-500">Features</th>
            {headers.map((h) => (
              <th key={h} className="px-4 py-5 text-center text-sm font-bold text-slate-900">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        {comparison.map((group) => (
          <tbody key={group.group}>
            <tr>
              <th colSpan={5} className="bg-white px-6 pt-8 pb-3 text-xs font-bold tracking-wider text-brand-700 uppercase">
                {group.group}
              </th>
            </tr>
            {group.rows.map((row) => (
              <tr key={row.label} className="border-t border-slate-100">
                <th scope="row" className="px-6 py-4 text-sm font-medium text-slate-700">
                  {row.label}
                </th>
                {row.values.map((v, i) => (
                  <td key={i} className="px-4 py-4 text-center">
                    <Cell value={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}
