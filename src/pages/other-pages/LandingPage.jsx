import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Search, ShieldCheck } from "lucide-react";
import {
  MarketplaceLayout,
  ProductCard,
  categories,
  products,
} from "./MarketplaceShared";

export default function LandingPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const navigate = useNavigate();

  function handleSearch(event) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (selectedCategory !== "All") params.set("category", selectedCategory);
    const search = params.toString();
    navigate(search ? `/browse?${search}` : "/browse");
  }

  return (
    <MarketplaceLayout home>
      <section className="relative isolate flex min-h-[480px] items-center justify-center overflow-hidden bg-[#10234F] px-4 py-14 text-white sm:px-7 sm:py-16">
        <div className="pointer-events-none absolute -right-36 -top-52 z-0 h-[520px] w-[520px] rounded-full border-[64px] border-white/[0.035]" />
        <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(19,65,112,0.68),_transparent_58%)]" />
        <img
          src="/images/tech-travel.png"
          alt=""
          className="pointer-events-none absolute -right-16 bottom-0 z-0 hidden w-[min(42vw,520px)] opacity-25 lg:block"
        />
        <div className="relative z-10 w-full max-w-[920px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-[#D8F3E2]">
            <ShieldCheck size={14} />
            Your neighbourhood marketplace
          </span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-6xl">
            Good things are better{" "}
            <span className="text-[#71D591]">shared.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#D1D8E6] sm:text-base">
            Rent the things you need, find your next great deal, and discover
            useful things right around the corner.
          </p>

          <div className="mx-auto mt-8 max-w-[900px] overflow-hidden rounded-[22px] bg-white text-left text-[#172033] shadow-2xl">
            <div className="hide-scrollbar flex gap-1 overflow-x-auto border-b border-[#EDF0F4] px-3 sm:justify-center sm:px-5">
              {["All", ...categories.map((category) => category.name)].map(
                (category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={selectedCategory === category}
                    className={`shrink-0 border-b-2 px-3 py-4 text-xs font-bold transition sm:px-5 sm:text-sm ${
                      selectedCategory === category
                        ? "border-[#21A455] text-[#168543]"
                        : "border-transparent text-[#687588] hover:text-[#168543]"
                    }`}
                  >
                    {category}
                  </button>
                ),
              )}
            </div>
            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5"
            >
              <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#E5E9EF] bg-[#F8FAFC] px-4">
                <Search size={19} className="shrink-0 text-[#8490A2]" />
                <input
                  aria-label="Search items"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="What are you looking for?"
                  className="h-14 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#97A1AF]"
                />
              </label>
              <button className="h-14 min-w-[112px] shrink-0 rounded-xl bg-[#21A455] px-8 text-sm font-bold text-white transition hover:bg-[#188744]">
                Search
              </button>
            </form>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-[#D1D8E6]">
            <span>Popular:</span>
            {["Camera", "Power tools", "Camping"].map((item) => (
              <Link
                key={item}
                to={`/browse?q=${encodeURIComponent(item)}`}
                className="rounded-full bg-white/10 px-3 py-1.5 transition hover:bg-white/20"
              >
                {item}
              </Link>
            ))}
            <Link
              to="/signup"
              className="ml-1 font-bold text-[#8BE0A4] hover:text-white"
            >
              Join RentBazar <ArrowRight size={13} className="ml-0.5 inline" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-7 sm:py-12">
        <section>
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#21824A]">
                Explore
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.04em] text-[#10234F]">
                Browse categories
              </h2>
            </div>
            <Link to="/browse" className="text-sm font-bold text-[#168543]">
              All listings <ArrowRight size={15} className="ml-1 inline" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {categories.map(({ name, icon: Icon, color }) => (
              <Link
                key={name}
                to={`/browse?category=${encodeURIComponent(name)}`}
                className="flex items-center gap-3 rounded-2xl border border-[#E8ECF2] bg-white p-4 transition hover:border-[#B9DFC5] hover:shadow-sm"
              >
                <span
                  className={`grid h-11 w-11 place-items-center rounded-xl ${color}`}
                >
                  <Icon size={20} />
                </span>
                <span className="text-sm font-bold text-[#27344B]">{name}</span>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-11">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#21824A]">
                Picked for you
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-[-0.04em] text-[#10234F]">
                Popular near you
              </h2>
            </div>
            <Link to="/browse" className="text-sm font-bold text-[#168543]">
              See all <ArrowRight size={15} className="ml-1 inline" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DDECE2] bg-[#F0F8F2] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="text-xl font-extrabold text-[#10234F]">
              Have something useful to share?
            </h2>
            <p className="mt-1 text-sm text-[#687588]">
              List an item and let your neighbours put it to good use.
            </p>
          </div>
          <Link
            to="/listings/new"
            className="rounded-xl bg-[#10234F] px-5 py-3 text-sm font-bold text-white hover:bg-[#1A3672]"
          >
            Create a listing <ArrowRight size={15} className="ml-1 inline" />
          </Link>
        </section>
      </div>
    </MarketplaceLayout>
  );
}
