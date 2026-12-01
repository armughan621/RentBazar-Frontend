import {
  Camera,
  Heart,
  MapPin,
  Package,
  ShieldCheck,
  Star,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { SiteFooter, SiteHeader } from "../../components/SiteChrome";
import cameraImage from "../../images/camera.jpg";
import drillImage from "../../images/drill.jpg";
import playstationImage from "../../images/playstation.jpg";
import tentImage from "../../images/tent.jpg";

export const products = [
  {
    id: "camera",
    name: "Canon EOS 250D Camera",
    category: "Electronics",
    location: "Gulberg, Lahore",
    price: 3500,
    unit: "day",
    rating: "4.9",
    reviews: 18,
    owner: "Ayesha Khan",
    image: cameraImage,
    icon: Camera,
    tone: "mint",
    mode: "Rent",
    description:
      "Capture the moments that matter. Includes a camera body, 18–55mm lens, battery, charger and a padded carry case.",
  },
  {
    id: "drill",
    name: "Bosch Cordless Drill Kit",
    category: "Tools & DIY",
    location: "Johar Town, Lahore",
    price: 600,
    unit: "day",
    rating: "4.8",
    reviews: 12,
    owner: "Usman Ali",
    image: drillImage,
    icon: Package,
    tone: "blue",
    mode: "Rent",
    description:
      "A compact cordless drill for home projects. Comes with two batteries, charger and a set of common drill bits.",
  },
  {
    id: "tent",
    name: "Four-person camping tent",
    category: "Outdoor",
    location: "DHA Phase 5, Lahore",
    price: 1800,
    unit: "day",
    rating: "5.0",
    reviews: 9,
    owner: "Hamza Raza",
    image: tentImage,
    icon: Package,
    tone: "sand",
    mode: "Rent",
    description:
      "Weather-ready, easy-to-pitch tent with room for four. Includes groundsheet, poles and a convenient carry bag.",
  },
  {
    id: "console",
    name: "PlayStation 5 + 2 controllers",
    category: "Electronics",
    location: "Model Town, Lahore",
    price: 95000,
    unit: "",
    rating: "4.7",
    reviews: 24,
    owner: "Sara Ahmed",
    image: playstationImage,
    icon: Package,
    tone: "lavender",
    mode: "Sale",
    description:
      "PlayStation 5 console in excellent condition with two wireless controllers and all original cables.",
  },
];

export const categories = [
  { name: "Electronics", icon: Camera, color: "bg-[#EEF2FF] text-[#4356B5]" },
  { name: "Tools & DIY", icon: Package, color: "bg-[#FFF5E8] text-[#B87316]" },
  { name: "Outdoor", icon: MapPin, color: "bg-[#E8F7EF] text-[#23824A]" },
  { name: "Home & Living", icon: UserRound, color: "bg-[#F9ECF3] text-[#A74779]" },
];

export const money = (amount) => `Rs ${Number(amount).toLocaleString("en-PK")}`;

export function MarketplaceLayout({ children, active = "", home = false }) {
  return (
    <div className="min-h-screen bg-[#F7F9FC] font-['Inter',sans-serif] text-[#172033]">
      <SiteHeader active={active} variant={home ? "home" : "marketplace"} categories={home ? categories : []} />
      <main className={home ? "pb-24 md:pb-0" : "mx-auto max-w-[1240px] px-4 pb-16 pt-7 sm:px-7 sm:pt-10"}>
        {!home && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#DDECE2] bg-[#F0F8F2] px-4 py-3 text-xs leading-5 text-[#456851]">
            <ShieldCheck size={16} className="shrink-0 text-[#23824A]" />
            Marketplace preview — actions and listings are sample data and aren’t connected to a marketplace service yet.
          </div>
        )}
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function PageHeading({ eyebrow, title, description, action }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#21824A]">
            {eyebrow}
          </p>
        )}
        <h1 className="text-3xl font-extrabold tracking-[-0.045em] text-[#10234F] sm:text-[38px]">
          {title}
        </h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-[#687588]">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function ProductCard({ item, compact = false }) {
  const color =
    item.tone === "mint" ? "from-[#DDF5EA] to-[#C7EADB]" :
      item.tone === "blue" ? "from-[#E4EBFF] to-[#CEDAFF]" :
        item.tone === "sand" ? "from-[#FFF0D8] to-[#F5DBB0]" : "from-[#EEE7FF] to-[#DCD0FF]";
  return (
    <article className={`overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white transition hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(27,51,83,0.09)] ${compact ? "" : ""}`}>
      <Link to={`/listings/${item.id}`} className={`relative block ${compact ? "h-36" : "h-48"} overflow-hidden bg-gradient-to-br ${color}`}>
        <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-contain p-2 mix-blend-multiply" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#3A4B5D]">{item.mode}</span>
        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-[#64748B]"><Heart size={16} /></span>
      </Link>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#748094]">{item.category}</span>
          <span className="flex items-center gap-1 text-xs font-semibold text-[#6A7382]"><Star size={13} className="fill-[#F5B640] text-[#F5B640]" />{item.rating} <span className="font-normal">({item.reviews})</span></span>
        </div>
        <Link to={`/listings/${item.id}`} className="mt-1 block text-base font-bold text-[#182849] hover:text-[#168543]">{item.name}</Link>
        <p className="mt-1 flex items-center gap-1 text-xs text-[#7B8798]"><MapPin size={13} />{item.location}</p>
        <div className="mt-4 flex items-end justify-between border-t border-[#F0F2F6] pt-3">
          <p className="text-lg font-extrabold text-[#10234F]">{money(item.price)}{item.unit && <span className="text-xs font-medium text-[#748094]">/{item.unit}</span>}</p>
          <Link to={`/listings/${item.id}`} className="text-xs font-bold text-[#168543] hover:underline">{item.mode === "Rent" ? "View item" : "View details"} <span aria-hidden="true">→</span></Link>
        </div>
      </div>
    </article>
  );
}
