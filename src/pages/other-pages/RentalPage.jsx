import { useState } from "react";
import { Link } from "react-router-dom";
import { Camera } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function RentalPage() {
  const [step, setStep] = useState(0);
  const steps = ["Request sent", "Agreement confirmed", "Rental active", "Return processing"];
  return (
    <MarketplaceLayout>
      <PageHeading eyebrow="Your rentals" title="Rental requests & agreements" description="Follow each rental from the first request through to return." />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-5 sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-semibold text-[#748094]">RENTAL · RB-20481</p><h2 className="mt-1 text-xl font-extrabold text-[#10234F]">Canon EOS 250D Camera</h2><p className="mt-1 text-sm text-[#748094]">Ayesha Khan · 2 days · Jun 12–14</p></div><span className="rounded-full bg-[#FFF5E8] px-3 py-1.5 text-xs font-bold text-[#A86A12]">{steps[step]}</span></div>
          <div className="mt-8 grid grid-cols-4 gap-2">{steps.map((label, index) => <div key={label}><div className={`h-1.5 rounded-full ${index <= step ? "bg-[#21A455]" : "bg-[#E8ECF2]"}`} /><div className={`mt-2 text-[10px] leading-4 sm:text-xs ${index <= step ? "font-bold text-[#23824A]" : "text-[#8793A4]"}`}>{label}</div></div>)}</div>
          <div className="mt-7 rounded-xl bg-[#F7F9FC] p-4"><h3 className="text-sm font-bold text-[#27344B]">Rental agreement</h3><p className="mt-1 text-xs leading-5 text-[#748094]">Review pickup, condition and return details with the owner before confirming. This sample agreement is not a legal document.</p><button className="mt-3 rounded-lg border border-[#DCE3EB] bg-white px-3 py-2 text-xs font-bold text-[#435064]">Review agreement</button></div>
          <button disabled={step === steps.length - 1} onClick={() => setStep((value) => Math.min(value + 1, steps.length - 1))} className="mt-5 rounded-xl bg-[#10234F] px-5 py-3 text-sm font-bold text-white hover:bg-[#1A3672] disabled:cursor-not-allowed disabled:opacity-50">Advance preview status</button>
        </section>
        <aside className="rounded-2xl border border-[#E8ECF2] bg-white p-5"><h2 className="font-bold text-[#10234F]">Rental summary</h2><div className="mt-4 space-y-3 text-sm"><div className="flex justify-between text-[#687588]"><span>2 days × Rs 3,500</span><span className="font-semibold text-[#27344B]">Rs 7,000</span></div><div className="flex justify-between border-t border-[#F0F2F6] pt-3 font-bold text-[#10234F]"><span>Total</span><span>Rs 7,000</span></div></div><p className="mt-4 rounded-xl bg-[#EFF8F1] p-3 text-xs leading-5 text-[#456851]">Make sure both parties agree on item condition and return timing before pickup.</p>        <Link to="/payments" className="mt-4 block rounded-xl border border-[#DCE3EB] px-4 py-3 text-center text-sm font-bold text-[#33415A] hover:bg-[#F7F9FC]">View deposit & payment →</Link><Link to="/tracking" className="mt-2 block rounded-xl border border-[#DCE3EB] px-4 py-3 text-center text-sm font-bold text-[#33415A] hover:bg-[#F7F9FC]">Track delivery or return →</Link></aside>
      </div>
    </MarketplaceLayout>
  );
}
