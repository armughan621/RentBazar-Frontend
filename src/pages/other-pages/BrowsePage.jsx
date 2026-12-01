import { useMemo, useState } from "react";
import { ArrowDownUp, Filter, MapPin, Search, SlidersHorizontal } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function BrowsePage() {
  const params = new URLSearchParams(window.location.search);
  const [query, setQuery] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("category") || "All categories");
  const [mode, setMode] = useState("All");
  const [maxPrice, setMaxPrice] = useState("");
  const [listView, setListView] = useState(false);
  const results = useMemo(() => products.filter((item) => {
    const text = `${item.name} ${item.category} ${item.location}`.toLowerCase();
    return (!query || text.includes(query.toLowerCase())) &&
      (category === "All categories" || item.category === category) &&
      (mode === "All" || item.mode === mode) &&
      (!maxPrice || item.price <= Number(maxPrice));
  }), [category, maxPrice, mode, query]);
  return (
    <MarketplaceLayout active="/browse">
      <PageHeading eyebrow="Find your next useful thing" title="Browse listings" description="Explore items available to rent or buy from people in your community." />
      <div className="grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="h-fit rounded-2xl border border-[#E8ECF2] bg-white p-5">
          <div className="flex items-center justify-between"><h2 className="font-bold text-[#10234F]"><SlidersHorizontal size={16} className="mr-2 inline" />Filters</h2><button onClick={() => { setCategory("All categories"); setMode("All"); setMaxPrice(""); setQuery(""); }} className="text-xs font-semibold text-[#168543]">Reset</button></div>
          <label className="mt-5 block text-xs font-bold text-[#526075]">Search</label><div className="mt-2 flex items-center gap-2 rounded-xl border border-[#E4E9F0] px-3"><Search size={15} className="text-[#8490A2]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Item or location" className="h-10 min-w-0 flex-1 text-sm outline-none" /></div>
          <label htmlFor="market-category" className="mt-5 block text-xs font-bold text-[#526075]">Category</label><select id="market-category" value={category} onChange={(event) => setCategory(event.target.value)} className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] bg-white px-3 text-sm"><option>All categories</option>{categories.map((item) => <option key={item.name}>{item.name}</option>)}</select>
          <p className="mt-5 text-xs font-bold text-[#526075]">Listing type</p><div className="mt-2 flex gap-2">{["All", "Rent", "Sale"].map((item) => <button key={item} onClick={() => setMode(item)} className={`flex-1 rounded-lg border px-2 py-2 text-xs font-semibold ${mode === item ? "border-[#21824A] bg-[#EFF8F1] text-[#168543]" : "border-[#E4E9F0] text-[#667085]"}`}>{item}</button>)}</div>
          <label htmlFor="max-price" className="mt-5 block text-xs font-bold text-[#526075]">Maximum price (Rs)</label><input id="max-price" inputMode="numeric" value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} placeholder="Any price" className="mt-2 h-11 w-full rounded-xl border border-[#E4E9F0] px-3 text-sm outline-none focus:border-[#21824A]" />
          <div className="mt-5 flex items-center gap-2 border-t border-[#F0F2F6] pt-4 text-xs text-[#7B8798]"><MapPin size={14} /> Lahore and nearby</div>
        </aside>
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-[#687588]"><strong className="text-[#27344B]">{results.length} items</strong> available</p><div className="flex items-center gap-2"><button className="rounded-lg border border-[#E4E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#566276]"><ArrowDownUp size={14} className="mr-1 inline" /> Recommended</button><button onClick={() => setListView((value) => !value)} className="rounded-lg border border-[#E4E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#566276]"><Filter size={14} className="mr-1 inline" />{listView ? "Grid view" : "List view"}</button></div></div>
          {results.length ? <div className={listView ? "grid gap-3" : "grid gap-4 sm:grid-cols-2 xl:grid-cols-3"}>{results.map((item) => <ProductCard key={item.id} item={item} compact={listView} />)}</div> : <div className="rounded-2xl border border-dashed border-[#D8E0EA] bg-white px-6 py-14 text-center"><Search size={28} className="mx-auto text-[#A6B0BF]" /><h2 className="mt-3 font-bold text-[#27344B]">No listings match those filters</h2><p className="mt-1 text-sm text-[#7B8798]">Try a different search or clear some filters.</p></div>}
        </section>
      </div>
    </MarketplaceLayout>
  );
}
