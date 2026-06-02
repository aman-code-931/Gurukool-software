"use client";

import { useState } from "react";

interface ContractForm {
  companyName: string;
  referenceBy: string;
  contractStage: string;
  studyName: string;
  protocolNumber: string;
  contractType: string;
  phase: string;
  dateOfContract: string;
  endDateOfContract: string;
  durationOfContract: string;
  typeOfModule: string;
  moduleName: string;
  videoDuration: string;
  version: string;
  language: string;
  deliveryDate: string;
  amountUSD: string;
  poNumber: string;
  contractTermination: string;
  description: string;
}

const initialForm: ContractForm = {
  companyName: "",
  referenceBy: "",
  contractStage: "",
  studyName: "",
  protocolNumber: "",
  contractType: "",
  phase: "",
  dateOfContract: "",
  endDateOfContract: "",
  durationOfContract: "",
  typeOfModule: "",
  moduleName: "",
  videoDuration: "",
  version: "",
  language: "",
  deliveryDate: "",
  amountUSD: "",
  poNumber: "",
  contractTermination: "",
  description: "",
};

export default function ContractForm() {
  const [form, setForm] = useState<ContractForm>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClass =
    "w-full px-3 py-2 rounded-md border border-gray-300 bg-white text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent placeholder-gray-400 transition";

  const labelClass =
    "block text-xs font-semibold text-gray-600 mb-1 uppercase tracking-wide";

  return (
    <div className="min-h-screen bg-[#0a1628] flex items-start justify-center py-10 px-4">
      <div className="w-full max-w-6xl bg-[#f0f2f5] rounded-2xl shadow-2xl overflow-hidden">
        {/* Form Header */}
        <div className="bg-[#0f2044] px-8 py-5 border-b border-blue-900">
          <h1 className="text-2xl font-bold text-white tracking-tight">
            New Contract
          </h1>
          <p className="text-blue-300 text-sm mt-1">
            All fields are mandatory
          </p>
        </div>

        <form onSubmit={handleSubmit} className="px-8 py-7 space-y-6">
          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className={labelClass}>Company Name*</label>
              <input type="text" name="companyName" value={form.companyName} onChange={handleChange} required placeholder="Enter company name" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Reference By*</label>
              <input type="text" name="referenceBy" value={form.referenceBy} onChange={handleChange} required placeholder="Enter reference" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Contract Stage*</label>
              <select name="contractStage" value={form.contractStage} onChange={handleChange} required className={inputClass}>
                <option value="">Select stage</option>
                <option value="Draft">Draft</option>
                <option value="Signed">Signed</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Study Name*</label>
              <input type="text" name="studyName" value={form.studyName} onChange={handleChange} required placeholder="Enter study name" className={inputClass} />
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className={labelClass}>Protocol Number*</label>
              <input type="text" name="protocolNumber" value={form.protocolNumber} onChange={handleChange} required placeholder="Enter protocol no." className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Contract Type*</label>
              <select name="contractType" value={form.contractType} onChange={handleChange} required className={inputClass}>
                <option value="">Select type</option>
                <option value="Consulting Agreement">Consulting Agreement</option>
                <option value="Steering Committee">Steering Committee</option>
              </select>
            </div>
            <div>
              <label className={labelClass}>Phase*</label>
              <input type="text" name="phase" value={form.phase} onChange={handleChange} required placeholder="Enter phase" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Date of Contract*</label>
              <input type="date" name="dateOfContract" value={form.dateOfContract} onChange={handleChange} required className={inputClass} />
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className={labelClass}>End Date of Contract*</label>
              <input type="date" name="endDateOfContract" value={form.endDateOfContract} onChange={handleChange} required className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Duration of the Contract*</label>
              <input type="text" name="durationOfContract" value={form.durationOfContract} onChange={handleChange} required placeholder="e.g. 12 months" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Type of Module*</label>
              <input type="text" name="typeOfModule" value={form.typeOfModule} onChange={handleChange} required placeholder="Enter module type" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Module Name*</label>
              <input type="text" name="moduleName" value={form.moduleName} onChange={handleChange} required placeholder="Enter module name" className={inputClass} />
            </div>
          </div>

          {/* Row 4 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className={labelClass}>Video Duration*</label>
              <input type="text" name="videoDuration" value={form.videoDuration} onChange={handleChange} required placeholder="e.g. 30 mins" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Version*</label>
              <input type="text" name="version" value={form.version} onChange={handleChange} required placeholder="e.g. v1.0" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Language*</label>
              <input type="text" name="language" value={form.language} onChange={handleChange} required placeholder="e.g. English" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Delivery Date*</label>
              <input type="date" name="deliveryDate" value={form.deliveryDate} onChange={handleChange} required className={inputClass} />
            </div>
          </div>

          {/* Row 5 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label className={labelClass}>Amount in USD ($)*</label>
              <input type="number" name="amountUSD" value={form.amountUSD} onChange={handleChange} required step="0.01" min="0" placeholder="0.00" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>PO Number*</label>
              <input type="text" name="poNumber" value={form.poNumber} onChange={handleChange} required placeholder="Enter PO number" className={inputClass} />
            </div>
            <div>
              <label className={labelClass}>Contract Termination*</label>
              <select name="contractTermination" value={form.contractTermination} onChange={handleChange} required className={inputClass}>
                <option value="">Select option</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </div>
            <div />
          </div>

          {/* Description — full width row */}
          <div>
            <label className={labelClass}>Description*</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows={5}
              placeholder="Enter a detailed description of the contract..."
              className={`${inputClass} resize-y`}
            />
          </div>

          {/* Footer */}
          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-8 py-2.5 bg-[#0f2044] hover:bg-[#1a3566] text-white font-semibold rounded-lg shadow transition-colors duration-200 text-sm tracking-wide"
            >
              {submitted ? "✓ Contract Saved!" : "Save Contract"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}





