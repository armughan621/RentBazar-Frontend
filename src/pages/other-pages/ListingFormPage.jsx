import { useState } from "react";
import { CheckCircle2, MessageCircle, ShieldCheck, Upload } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function ListingFormPage() {
  const [message, setMessage] = useState("");
  return (
    <MarketplaceLayout active="/listings/new">
      <PageHeading eyebrow="Share with your community" title="Create a listing" description="Tell people what you’re offering and set clear availability and pricing." />
      <form onSubmit={(event) => { event.preventDefault(); setMessage("Your listing is saved in this preview. It hasn’t been published."); }} className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-5 rounded-2xl border border-[#E8ECF2] bg-white p-5 sm:p-7">
          <label className="block text-xs font-bold text-[#526075]">Listing title<input required placeholder="e.g. Canon camera with lens" className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] px-3 text-sm font-normal outline-none focus:border-[#21824A]" /></label>
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold text-[#526075]">Category<select required className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] bg-white px-3 text-sm font-normal"><option value="">Choose category</option>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select></label><label className="text-xs font-bold text-[#526075]">Listing type<select className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] bg-white px-3 text-sm font-normal"><option>For rent</option><option>For sale</option></select></label></div>
          <label className="block text-xs font-bold text-[#526075]">Description<textarea required rows={5} placeholder="Describe the item, condition, what's included and anything renters should know." className="mt-2 w-full rounded-xl border border-[#E4E9F0] p-3 text-sm font-normal outline-none focus:border-[#21824A]" /></label>
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-bold text-[#526075]">Price (Rs)<input required type="number" min="1" placeholder="0" className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] px-3 text-sm font-normal outline-none focus:border-[#21824A]" /></label><label className="text-xs font-bold text-[#526075]">Availability<input type="text" placeholder="e.g. Weekends, 9am–6pm" className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] px-3 text-sm font-normal outline-none focus:border-[#21824A]" /></label></div>
          <label className="block text-xs font-bold text-[#526075]">Pickup location<input required placeholder="Neighbourhood or area" className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] px-3 text-sm font-normal outline-none focus:border-[#21824A]" /></label>
        </div>
        <aside className="space-y-4"><label className="flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-[#CDD6E2] bg-white p-6 text-center hover:border-[#69B985]"><Upload size={23} className="text-[#21824A]" /><span className="mt-3 text-sm font-bold text-[#3D4A5E]">Add item photos</span><span className="mt-1 text-xs text-[#8A95A5]">Image selection preview only</span><input type="file" accept="image/*" multiple className="sr-only" /></label><div className="rounded-2xl border border-[#E8ECF2] bg-white p-5"><h2 className="font-bold text-[#10234F]">Before you publish</h2><ul className="mt-3 space-y-3 text-xs leading-5 text-[#687588]"><li className="flex gap-2"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#21824A]" />Use clear, recent photos of your item.</li><li className="flex gap-2"><CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#21824A]" />Be transparent about condition and availability.</li><li className="flex gap-2"><MessageCircle size={15} className="mt-0.5 shrink-0 text-[#21824A]" />Keep communication on RentBazar.</li></ul></div><button className="w-full rounded-xl bg-[#21A455] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#188744]">Save listing</button>{message && <p role="status" className="text-sm leading-5 text-[#23824A]">{message}</p>}</aside>
      </form>
    </MarketplaceLayout>
  );
}
