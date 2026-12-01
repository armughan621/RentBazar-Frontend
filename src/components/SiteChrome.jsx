import {
  Bell,
  ChevronDown,
  Home,
  MessageCircle,
  Plus,
  Search,
  UserRound,
} from "lucide-react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";

const navItems = [
  { label: "Browse", to: "/browse" },
  { label: "Rentals", to: "/rentals" },
  { label: "List an item", to: "/listings/new" },
  { label: "Messages", to: "/messages" },
];

const headerStyle = {
  background:
    "linear-gradient(145deg, #0A1F5C 0%, #123D82 68%, #08768A 100%)",
};

function Brand({ dark = false }) {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="RentBazar home">
      <img src="/images/logo.png" alt="" className="h-10 w-10 object-contain" />
      <span className={`text-xl font-extrabold tracking-[-0.06em] ${dark ? "text-[#10234F]" : "text-white"}`}>
        Rent<span className="text-[#22B24C]">Bazar</span>
      </span>
    </Link>
  );
}

function HomeHeader({ categories = [] }) {
  return (
    <>
      <header
        className="sticky top-0 z-30 border-b border-white/10 text-white shadow-sm"
        style={headerStyle}
      >
        <div className="hidden border-b border-white/10 bg-white/5 text-xs text-[#D4DDF2] sm:block">
          <div className="mx-auto flex max-w-[1240px] justify-end gap-4 px-4 py-2 sm:px-7">
              <Link to="/login" className="hover:text-white">Sign in</Link>
              <Link to="/signup" className="hover:text-white">Join RentBazar</Link>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 sm:px-7">
          <Brand />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {navItems.filter((item) => item.to !== "/listings/new").map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`text-sm font-semibold transition hover:text-[#39D882] ${
                  item.to === "/browse" ? "text-[#39D882]" : "text-[#D4DDF2]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/notifications"
              aria-label="Notifications"
              className="relative grid h-10 w-10 place-items-center rounded-xl text-white/85 hover:bg-white/10"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#21A455]" />
            </Link>
            <Link
              to="/profile"
              aria-label="My account"
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-[#39D882] hover:bg-white/20"
            >
              <UserRound size={18} />
            </Link>
            <Link
              to="/listings/new"
              className="hidden rounded-xl bg-[#21A455] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#188744] sm:inline-flex"
            >
              <Plus size={17} className="mr-1 inline" />
              List an item
            </Link>
          </div>
        </div>
        <nav
          className="hide-scrollbar flex gap-6 overflow-x-auto border-t border-white/10 px-4 py-3 sm:justify-center sm:px-7"
          aria-label="Browse categories"
        >
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/browse?category=${encodeURIComponent(category.name)}`}
              className="shrink-0 text-xs font-semibold text-[#D4DDF2] transition hover:text-[#39D882]"
            >
              {category.name}
            </Link>
          ))}
          <Link
            to="/browse"
            className="shrink-0 text-xs font-semibold text-[#D4DDF2] transition hover:text-[#39D882]"
          >
            View all
          </Link>
        </nav>
      </header>
      {createPortal(
        <nav
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#E8ECF2] bg-white px-2 pb-[env(safe-area-inset-bottom)] pt-2 shadow-[0_-8px_24px_rgba(27,51,83,0.08)] md:hidden"
          aria-label="Mobile navigation"
        >
          <Link to="/" className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-[#168543]">
            <Home size={19} />
            Home
          </Link>
          <Link to="/browse" className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-[#748094]">
            <Search size={19} />
            Search
          </Link>
          <Link to="/listings/new" aria-label="List an item" className="flex flex-col items-center gap-1 text-[10px] font-semibold text-[#748094]">
            <span className="-mt-5 grid h-12 w-12 place-items-center rounded-full border-4 border-white bg-[#21A455] text-white shadow-lg">
              <Plus size={23} />
            </span>
            List
          </Link>
          <Link to="/messages" className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-[#748094]">
            <MessageCircle size={19} />
            Messages
          </Link>
          <Link to="/profile" className="flex flex-col items-center gap-1 py-1 text-[10px] font-semibold text-[#748094]">
            <UserRound size={19} />
            Profile
          </Link>
        </nav>,
        document.body,
      )}
    </>
  );
}

export function SiteHeader({ active = "", variant = "marketplace", categories = [] }) {
  if (variant === "home") {
    return <HomeHeader categories={categories} />;
  }

  return (
    <header
      className="sticky top-0 z-30 border-b border-white/10 text-white backdrop-blur"
      style={headerStyle}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 sm:px-7">
        <Brand />
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`text-sm font-semibold transition hover:text-[#39D882] ${
                active === item.to ? "text-[#39D882]" : "text-[#D4DDF2]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {variant === "marketplace" ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              to="/notifications"
              aria-label="Notifications"
              className="relative grid h-10 w-10 place-items-center rounded-xl text-white/85 hover:bg-white/10"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#21A455]" />
            </Link>
            <Link
              to="/profile"
              className="flex h-10 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-[#39D882]">
                <UserRound size={15} />
              </span>
              <span className="hidden sm:inline">My account</span>
              <ChevronDown size={14} className="hidden text-white/70 sm:block" />
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link
              to="/login"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[#D4DDF2] hover:bg-white/10 hover:text-white"
            >
              Sign in
            </Link>
            <Link
              to="/signup"
              className="rounded-lg bg-[#22B24C] px-3 py-2 text-sm font-bold text-white transition hover:bg-[#1B963F]"
            >
              Join
            </Link>
          </div>
        )}
      </div>
      <nav
        className="flex justify-center gap-7 border-t border-white/10 px-4 py-2.5 md:hidden"
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`text-xs font-semibold ${
              active === item.to ? "text-[#39D882]" : "text-[#D4DDF2]"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer
      className="border-t border-white/10 text-xs text-[#D4DDF2]"
      style={headerStyle}
    >
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-4 py-5 sm:px-7">
        <Brand />
        <Link to="/trust" className="font-semibold text-[#39D882] hover:text-white">
          Trust & safety
        </Link>
      </div>
    </footer>
  );
}
