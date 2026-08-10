import Link from "next/link";
import { Building2, ArrowUpRight } from "lucide-react";
import { getSubsidiaries } from "@/lib/subsidiaries-content";

export default async function DashboardOverviewPage() {
  const subsidiaries = await getSubsidiaries();

  return (
    <div className="space-y-8">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-400">Subsidiaries</p>
          <p className="font-serif text-4xl font-bold text-[#0a192f] mt-3">{subsidiaries.length}</p>
          <p className="text-sm text-gray-500 mt-1">Managed content records</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-400">Categories</p>
          <p className="font-serif text-4xl font-bold text-[#0a192f] mt-3">
            {new Set(subsidiaries.map((item) => item.category)).size}
          </p>
          <p className="text-sm text-gray-500 mt-1">Industries represented</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gray-400">Public Pages</p>
          <p className="font-serif text-4xl font-bold text-[#0a192f] mt-3">{subsidiaries.length + 4}</p>
          <p className="text-sm text-gray-500 mt-1">Live pages on the site</p>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="font-serif text-lg font-bold text-[#0a192f]">Subsidiaries</h2>
          <Link
            href="/dashboard/subsidiaries"
            className="text-sm font-semibold text-[#d4af37] hover:text-[#0a192f] transition-colors flex items-center gap-1"
          >
            Manage all
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <ul className="divide-y divide-gray-100">
          {subsidiaries.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/dashboard/subsidiaries?slug=${item.slug}`}
                className="flex items-center justify-between px-6 py-4 hover:bg-[#f8fafc] transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex items-center justify-center h-9 w-9 rounded-lg bg-[#0a192f]/5 text-[#0a192f] shrink-0">
                    <Building2 size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0a192f] truncate">{item.name}</p>
                    <p className="text-xs text-gray-500 truncate">{item.tagline}</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full shrink-0 ml-3">
                  {item.category}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
