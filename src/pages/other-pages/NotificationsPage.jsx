import { useState } from "react";
import { CalendarDays, CheckCircle2, Package } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([{ title: "Rental request confirmed", detail: "Your request for the Canon camera was received.", time: "15 minutes ago", read: false, icon: CheckCircle2 }, { title: "Meeting time updated", detail: "Your verification call is now scheduled for tomorrow at 10:00 AM.", time: "Yesterday", read: false, icon: CalendarDays }, { title: "Rental return reminder", detail: "The drill rental is due back on Friday, June 14.", time: "2 days ago", read: true, icon: Package }]);
  const unread = notifications.filter((item) => !item.read).length;
  return (
    <MarketplaceLayout>
      <PageHeading eyebrow="Stay up to date" title="Notifications" description={`${unread} unread update${unread === 1 ? "" : "s"} about bookings, verification and rentals.`} action={<button onClick={() => setNotifications((items) => items.map((item) => ({ ...item, read: true })))} className="rounded-xl border border-[#E4E9F0] bg-white px-4 py-2.5 text-xs font-bold text-[#536176] hover:bg-[#F7F9FC]">Mark all as read</button>} />
      <section className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white">{notifications.map((item, index) => { const Icon = item.icon; return <article key={item.title} className={`flex gap-4 border-b border-[#F0F2F6] p-5 last:border-0 ${item.read ? "" : "bg-[#F8FBF9]"}`}><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#E8F5EC] text-[#21824A]"><Icon size={19} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2"><h2 className="text-sm font-bold text-[#27344B]">{item.title}{!item.read && <span className="ml-2 inline-block h-2 w-2 rounded-full bg-[#21A455]" />}</h2><span className="text-xs text-[#8793A4]">{item.time}</span></div><p className="mt-1 text-sm leading-5 text-[#687588]">{item.detail}</p></div>{!item.read && <button aria-label={`Mark ${item.title} as read`} onClick={() => setNotifications((items) => items.map((entry, i) => i === index ? { ...entry, read: true } : entry))} className="self-center text-xs font-bold text-[#168543]">Read</button>}</article>; })}</section>
    </MarketplaceLayout>
  );
}
