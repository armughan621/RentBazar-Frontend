import { useState } from "react";
import { Camera, CheckCircle2, CircleDollarSign, Clock3, ShieldCheck } from "lucide-react";
import { MarketplaceLayout, PageHeading, ProductCard, categories, money, products } from "./MarketplaceShared";

export default function PaymentPage() {
  const [paid, setPaid] = useState(false);
  return (
    <MarketplaceLayout>
      <PageHeading eyebrow="Secure checkout" title="Payment & deposit" description="Review the rental amount and see the sample escrow state before checkout." />
      <div className="mx-auto grid max-w-[900px] gap-6 lg:grid-cols-[1fr_320px]">
        <section className="rounded-2xl border border-[#E8ECF2] bg-white p-5 sm:p-7"><h2 className="text-lg font-bold text-[#10234F]">Payment method</h2><div className="mt-4 rounded-xl border border-[#B7DCC2] bg-[#F4FAF6] p-4"><div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-[#21824A]"><CircleDollarSign size={20} /></span><div><p className="text-sm font-bold text-[#27344B]">Demo checkout</p><p className="mt-0.5 text-xs text-[#748094]">No payment will be collected</p></div></div><CheckCircle2 size={18} className="text-[#21824A]" /></div></div><div className="mt-6 rounded-xl border border-[#E8ECF2] p-4"><h3 className="text-sm font-bold text-[#27344B]">Escrow status</h3><div className="mt-3 flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-full bg-[#FFF5E8] text-[#A86A12]"><Clock3 size={17} /></span><div><p className="text-sm font-semibold text-[#435064]">{paid ? "Deposit held (demo)" : "Awaiting payment"}</p><p className="mt-0.5 text-xs text-[#8793A4]">{paid ? "Sample state only — no funds were transferred." : "Deposit is held until the rental is returned."}</p></div></div></div><button onClick={() => setPaid(true)} disabled={paid} className="mt-6 w-full rounded-xl bg-[#21A455] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#188744] disabled:opacity-60">{paid ? "Demo deposit marked as held" : "Continue to demo checkout"}</button><p className="mt-3 text-center text-xs text-[#8793A4]">Preview only. This button does not charge a payment method.</p></section>
        <aside className="h-fit rounded-2xl border border-[#E8ECF2] bg-white p-5"><h2 className="font-bold text-[#10234F]">Order summary</h2><div className="mt-4 flex justify-between text-sm text-[#687588]"><span>Camera rental · 2 days</span><span>Rs 7,000</span></div><div className="mt-3 flex justify-between text-sm text-[#687588]"><span>Refundable deposit</span><span>Rs 2,000</span></div><div className="mt-4 flex justify-between border-t border-[#F0F2F6] pt-4 font-extrabold text-[#10234F]"><span>Total due</span><span>Rs 9,000</span></div><div className="mt-5 flex items-start gap-2 rounded-xl bg-[#F7F9FC] p-3 text-xs leading-5 text-[#748094]"><ShieldCheck size={15} className="mt-0.5 shrink-0 text-[#21824A]" />In a live checkout, escrow release rules and payment status would be confirmed by the payment provider.</div></aside>
      </div>
    </MarketplaceLayout>
  );
}
