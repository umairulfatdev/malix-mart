"use client";
export default function CustomerQuestionsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <h1 className="text-2xl font-black mb-6">Customer <span className="text-[#e8c36a]">Questions</span></h1>
        <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 text-center">
          <p className="text-zinc-500 text-sm py-10">No questions yet.</p>
        </div>
      </div>
    </div>
  );
}