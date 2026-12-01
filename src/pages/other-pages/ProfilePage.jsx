import { useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, Check, CheckCircle2, Upload } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);
  const [fileName, setFileName] = useState("");
  return (
    <MarketplaceLayout>
      <PageHeading eyebrow="Your account" title="Profile & verification" description="Keep your details up to date and review your verification status." />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <form onSubmit={(event) => { event.preventDefault(); setSaved(true); }} className="rounded-2xl border border-[#E8ECF2] bg-white p-5 sm:p-7">
          <h2 className="text-lg font-bold text-[#10234F]">Personal information</h2><p className="mt-1 text-sm text-[#7B8798]">Your contact details are only shared when needed for a transaction.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">{[["Full name", "Ayesha Khan"], ["Email address", "ayesha@example.com"], ["Phone number", "+92 300 1234567"], ["City", "Lahore"]].map(([label, placeholder]) => <label key={label} className="text-xs font-bold text-[#526075]">{label}<input defaultValue={placeholder} className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] px-3 text-sm font-normal text-[#27344B] outline-none focus:border-[#21824A]" /></label>)}</div>
          <div className="mt-7 border-t border-[#F0F2F6] pt-6"><h3 className="font-bold text-[#27344B]">Identity verification</h3><p className="mt-1 text-sm text-[#7B8798]">Add a clear photo of your government-issued ID to request verification.</p><label className="mt-4 flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-[#CDD6E2] bg-[#FAFBFD] px-4 py-7 text-center hover:border-[#69B985]"><Upload size={20} className="text-[#21824A]" /><span className="mt-2 text-sm font-semibold text-[#3D4A5E]">{fileName || "Choose an ID image"}</span><span className="mt-1 text-xs text-[#8A95A5]">JPG or PNG · preview only, not uploaded</span><input type="file" accept="image/png,image/jpeg" onChange={(event) => setFileName(event.target.files?.[0]?.name || "")} className="sr-only" /></label></div>
          <button className="mt-6 rounded-xl bg-[#10234F] px-5 py-3 text-sm font-bold text-white hover:bg-[#1A3672]">Save changes</button>{saved && <span role="status" className="ml-3 text-sm font-semibold text-[#23824A]"><Check size={15} className="mr-1 inline" />Saved in this preview</span>}
        </form>
        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#DDECE2] bg-[#F0F8F2] p-5"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-white text-[#23824A]"><BadgeCheck size={22} /></span><div><h2 className="font-bold text-[#194A2C]">Verification pending</h2><p className="mt-0.5 text-xs text-[#5C7965]">Your profile is under review</p></div></div><div className="mt-5 h-2 overflow-hidden rounded-full bg-white"><div className="h-full w-2/3 rounded-full bg-[#48AE68]" /></div><p className="mt-2 text-xs text-[#5C7965]">2 of 3 steps complete</p></div>
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-5"><h2 className="font-bold text-[#10234F]">Account status</h2><p className="mt-3 flex items-center gap-2 text-sm text-[#23824A]"><CheckCircle2 size={17} />Active</p><p className="mt-3 text-xs leading-5 text-[#7B8798]">No restrictions on your account. Verification and suspension status shown here are sample values.</p></div>
          <Link to="/trust" className="block rounded-2xl border border-[#E8ECF2] bg-white p-5 hover:border-[#B9DFC5]"><h2 className="font-bold text-[#10234F]">Your trust score</h2><p className="mt-2 text-3xl font-extrabold text-[#21824A]">92<span className="text-base text-[#9AA4B2]">/100</span></p><span className="mt-2 block text-xs font-semibold text-[#168543]">View history and reviews →</span></Link>
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-5"><h2 className="font-bold text-[#10234F]">Marketplace tools</h2><div className="mt-3 grid gap-2 text-sm font-semibold text-[#536176]"><Link to="/rentals" className="hover:text-[#168543]">Rental requests →</Link><Link to="/payments" className="hover:text-[#168543]">Payments & escrow →</Link><Link to="/tracking" className="hover:text-[#168543]">Order tracking →</Link><Link to="/disputes" className="hover:text-[#168543]">Report a dispute →</Link><Link to="/admin" className="hover:text-[#168543]">Admin preview →</Link></div></div>
        </aside>
      </div>
    </MarketplaceLayout>
  );
}
