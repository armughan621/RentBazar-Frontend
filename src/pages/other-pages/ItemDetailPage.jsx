import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin, MessageCircle, ShieldCheck, Star, UserRound } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function ItemDetailPage() {
  const { listingId } = useParams();
  const navigate = useNavigate();
  const item = products.find((entry) => entry.id === listingId) || products[0];
  const color = item.tone === "mint" ? "from-[#DDF5EA] to-[#C7EADB]" : item.tone === "blue" ? "from-[#E4EBFF] to-[#CEDAFF]" : item.tone === "sand" ? "from-[#FFF0D8] to-[#F5DBB0]" : "from-[#EEE7FF] to-[#DCD0FF]";
  return (
    <MarketplaceLayout>
      <Link to="/browse" className="mb-5 inline-block text-sm font-semibold text-[#168543] hover:underline">← Back to listings</Link>
      <div className="grid gap-7 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <div className={`relative grid min-h-[300px] place-items-center overflow-hidden rounded-[24px] bg-gradient-to-br ${color} sm:min-h-[440px}`}><img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-contain p-4 mix-blend-multiply" /><span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#3A4B5D]">{item.mode} listing</span></div>
          <div className="mt-5 rounded-2xl border border-[#E8ECF2] bg-white p-5"><h2 className="font-bold text-[#10234F]">About this item</h2><p className="mt-2 text-sm leading-6 text-[#687588]">{item.description}</p><div className="mt-5 flex flex-wrap gap-5 text-xs text-[#687588]"><span className="flex items-center gap-1"><MapPin size={14} />{item.location}</span><span className="flex items-center gap-1"><Star size={14} className="fill-[#F5B640] text-[#F5B640]" />{item.rating} ({item.reviews} reviews)</span></div></div>
        </div>
        <aside className="h-fit rounded-2xl border border-[#E8ECF2] bg-white p-5 sm:p-7">
          <span className="text-xs font-semibold text-[#748094]">{item.category}</span><h1 className="mt-2 text-2xl font-extrabold leading-tight tracking-[-0.04em] text-[#10234F]">{item.name}</h1>
          <p className="mt-5 text-3xl font-extrabold text-[#10234F]">{money(item.price)}{item.unit && <span className="text-sm font-medium text-[#748094]"> / {item.unit}</span>}</p>
          <div className="mt-5 rounded-xl bg-[#F7F9FC] p-4"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-[#E8F5EC] text-[#23824A]"><UserRound size={20} /></span><div><p className="font-bold text-[#27344B]">{item.owner}</p><p className="mt-0.5 flex items-center gap-1 text-xs text-[#748094]"><BadgeCheck size={13} className="text-[#21824A]" />Verified community member</p></div></div></div>
          <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-[#687588]"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#21824A]" />Keep payment and contact details within the platform for a safer transaction.</p>
          <button onClick={() => navigate(item.mode === "Rent" ? "/rentals" : "/messages")} className="mt-5 w-full rounded-xl bg-[#21A455] px-4 py-3.5 text-sm font-bold text-white hover:bg-[#188744]">{item.mode === "Rent" ? "Request to rent" : "Contact seller"} <ArrowRight size={15} className="ml-1 inline" /></button>
          <button onClick={() => navigate("/messages")} className="mt-2 w-full rounded-xl border border-[#E4E9F0] px-4 py-3 text-sm font-bold text-[#33415A] hover:bg-[#F7F9FC]"><MessageCircle size={16} className="mr-2 inline" />Message owner</button>
        </aside>
      </div>
    </MarketplaceLayout>
  );
}
