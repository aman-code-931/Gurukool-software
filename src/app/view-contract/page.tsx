"use client";

import { useState } from "react";
import Header from "@/components/Header";

export default function ViewContractPage() {
    const [openModal, setOpenModal] = useState(false);
  return (
    <main className="min-h-screen bg-[#1E293B]">

      {/* HEADER */}
      <Header />

      {/* PAGE CONTENT */}
      <div className="pt-[100px] px-4 md:px-8 pb-10">

        {/* PAGE HEADER */}
        <div className="flex items-center justify-between mb-8">

          <div>
            <h1 className="text-3xl md:text-4xl font-black bg-gradient-to-r from-[#FFFFFF] via-[#BFDBFE] to-[#38BDF8] bg-clip-text text-transparent">
              Contract Management
            </h1>

            <p className="text-[#CBD5E1] mt-2">
              Manage and view all contract records.
            </p>
          </div>
        </div>

        {/* TABLE CONTAINER */}
    <div className="rounded-[28px] border border-[#CBD5E1] bg-[#F1F5F9] shadow-2xl overflow-hidden">

  {/* HORIZONTAL SCROLL */}
  <div className="overflow-x-auto">

    <div className="min-w-[900px]">

      {/* TABLE HEADER */}
      <div className="grid grid-cols-5 gap-4 px-6 py-6 bg-[#0B2454]">

        <h2 className="text-sm font-bold uppercase tracking-wide text-[#F8FAFC]">
          PO Number
        </h2>

        <h2 className="text-sm font-bold uppercase tracking-wide text-[#F8FAFC]">
          Company Name
        </h2>

        <h2 className="text-sm font-bold uppercase tracking-wide text-[#F8FAFC]">
          Date of Contract
        </h2>

        <h2 className="text-sm font-bold uppercase tracking-wide text-[#F8FAFC]">
          End of Contract
        </h2>

        <h2 className="text-sm font-bold uppercase tracking-wide text-[#F8FAFC]">
          Actions
        </h2>
      </div>

      {/* TABLE ROW */}
      <div className="grid grid-cols-5 gap-4 px-6 py-6 items-center bg-[#F8FAFC] hover:bg-[#EEF2F7] transition duration-300">

        {/* PO NUMBER */}
        <p className="text-[#0F172A] font-semibold">
          PO-2026-001
        </p>

        {/* COMPANY */}
        <p className="text-[#334155] font-medium">
          Gurukool Pvt Ltd
        </p>

        {/* DATE */}
        <p className="text-[#334155] font-medium">
          07 May 2026
        </p>

        {/* END DATE */}
        <p className="text-[#334155] font-medium">
          07 Nov 2026
        </p>

        {/* ACTION */}
        <div>
          <button
  onClick={() => setOpenModal(true)}
  className="px-6 h-11 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#38BDF8] hover:scale-[1.02] text-white font-semibold transition duration-300 shadow-md"
>
  View
</button>
        </div>
      </div>
    </div>
  </div>
</div>
      </div>
      {/* CONTRACT MODAL */}
{openModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">

    {/* MODAL BOX */}
    <div className="w-full max-w-5xl rounded-[30px] overflow-hidden bg-[#F1F5F9] shadow-2xl">

      {/* HEADER */}
      <div className="bg-[#0B2454] px-8 py-6 flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-black text-white">
            Contract Details
          </h2>

          <p className="text-[#BFDBFE] mt-1">
            View complete contract information.
          </p>
        </div>

        {/* CLOSE */}
        <button
          onClick={() => setOpenModal(false)}
          className="w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xl transition duration-300"
        >
          ✕
        </button>
      </div>

      {/* CONTENT */}
      {/* CONTENT */}
<div className="bg-[#EEF2F7] px-6 md:px-8 py-8 max-h-[75vh] overflow-y-auto">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

    {[
      ["Company Name*", "Gurukool Pvt .Ltd"],
      ["Reference By*", "Aman Rohilla"],
      ["Contract Stage*", "Signed"],
      ["Study Name*", "Other Research"],
      ["Protocol Number*", "PR-2026-001"],
      ["Contract Type*", "Consulting Agreement"],
      ["Phase*", "Phase 3"],
      ["Date of Contract*", "07 May 2026"],
      ["End Date of Contract*", "07 Nov 2026"],
      ["Duration of Contract*", "12 Months"],
      ["Type of Module*", "Practice Exercise"],
      ["Module Name*", "Safety Module"],
      ["Video Duration*", "45 Minutes"],
      ["Version*", "v1.2.0"],
      ["Language*", "English (US),Hindi Bothh"],
      ["Delivery Date*", "20 May 2026"],
      ["Amount in USD ($)*", "$50,000"],
      ["PO Number*", "PO-2026-102"],
      ["Contract Termination*", "Mendatory 3 months"],
    ].map(([label, value], index) => (
      <div key={index}>

        {/* LABEL */}
        <label className="block text-xs font-bold uppercase tracking-[1px] text-[#334155] mb-2">
          {label}
        </label>

        {/* VALUE BOX */}
        <div className="w-full min-h-[52px] rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-[#0F172A] font-medium shadow-sm flex items-center">

          {value}
        </div>
      </div>
    ))}

    {/* DESCRIPTION */}
    <div className="md:col-span-2">

      <label className="block text-xs font-bold uppercase tracking-[1px] text-[#334155] mb-2">
        Description*
      </label>

      <div className="rounded-2xl border border-[#CBD5E1] bg-white px-5 py-5 text-[#334155] leading-7 shadow-sm min-h-[140px]">

        (Example purpose)This contract is related to pharmaceutical training and educational
        module delivery for enterprise learning systems.
      </div>
    </div>
  </div>
</div>
    </div>
  </div>
)}
    </main>
  );
}