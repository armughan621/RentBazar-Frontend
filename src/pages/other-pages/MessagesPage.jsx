import { useState } from "react";
import { Link } from "react-router-dom";
import { Camera, Search, ShieldAlert } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function MessagesPage() {
  const [messages, setMessages] = useState([{ from: "owner", text: "Hi! The camera is available this weekend. Let me know what dates work for you." }, { from: "me", text: "Great, I’m checking the dates now. Thanks!" }]);
  const [draft, setDraft] = useState("");
  const [warning, setWarning] = useState("");
  const send = (event) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    if (/\b[\w.+-]+@[\w.-]+\.[a-z]{2,}\b|\b(?:\+?\d[\d\s()-]{7,}\d)\b|https?:\/\/|www\./i.test(text)) {
      setWarning("For your safety, keep phone numbers, email addresses and external links out of chat.");
      return;
    }
    setMessages((items) => [...items, { from: "me", text }]);
    setDraft("");
    setWarning("");
  };
  return (
    <MarketplaceLayout active="/messages">
      <PageHeading eyebrow="Stay in touch" title="Messages" description="Coordinate with other members while keeping your conversations on-platform." />
      <div className="grid min-h-[560px] overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white md:grid-cols-[300px_1fr]">
        <aside className="border-b border-[#E8ECF2] md:border-b-0 md:border-r"><div className="p-4"><div className="flex items-center gap-2 rounded-xl bg-[#F7F9FC] px-3"><Search size={15} className="text-[#8793A4]" /><input placeholder="Search messages" className="h-10 w-full bg-transparent text-sm outline-none" /></div></div><button className="flex w-full items-center gap-3 border-l-[3px] border-[#21A455] bg-[#F4FAF6] px-4 py-4 text-left"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#E7EEFF] text-sm font-bold text-[#4356B5]">AK</span><span className="min-w-0 flex-1"><span className="block text-sm font-bold text-[#27344B]">Ayesha Khan</span><span className="mt-1 block truncate text-xs text-[#7B8798]">Camera rental · This weekend</span></span><span className="h-2 w-2 rounded-full bg-[#21A455]" /></button></aside>
        <section className="flex min-h-[480px] flex-col"><header className="flex items-center justify-between border-b border-[#E8ECF2] px-5 py-4"><div><h2 className="font-bold text-[#27344B]">Ayesha Khan</h2><p className="mt-0.5 text-xs text-[#7B8798]">Canon EOS 250D Camera</p></div><Link to="/listings/camera" className="text-xs font-bold text-[#168543]">View listing</Link></header><div className="flex-1 space-y-4 overflow-auto bg-[#FBFCFE] p-5">{messages.map((message, index) => <div key={`${message.from}-${index}`} className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}><p className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-5 ${message.from === "me" ? "rounded-br-sm bg-[#10234F] text-white" : "rounded-bl-sm bg-white text-[#435064] shadow-sm"}`}>{message.text}</p></div>)}</div><div className="border-t border-[#E8ECF2] p-4"><div role="status" className="mb-3 flex items-center gap-2 rounded-lg bg-[#FFF7E8] px-3 py-2 text-xs text-[#845C16]"><ShieldAlert size={15} />Safety reminder: never share contact details or pay outside the platform.</div>{warning && <p role="alert" className="mb-2 text-xs font-semibold text-[#B42318]">{warning}</p>}<form onSubmit={send} className="flex gap-2"><input value={draft} onChange={(event) => { setDraft(event.target.value); setWarning(""); }} placeholder="Write a message..." className="h-11 min-w-0 flex-1 rounded-xl border border-[#E4E9F0] px-3 text-sm outline-none focus:border-[#21824A]" /><button aria-label="Send message" className="rounded-xl bg-[#21A455] px-4 text-sm font-bold text-white hover:bg-[#188744]">Send</button></form></div></section>
      </div>
    </MarketplaceLayout>
  );
}
