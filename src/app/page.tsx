import Header from "@/components/Header";
import ContractForm from "@/components/ContractForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#1E293B]">
      
      <Header />

      {/* PAGE CONTENT */}
      <div className="pt-[90px]">
        <ContractForm />
      </div>
    </main>
  );
}