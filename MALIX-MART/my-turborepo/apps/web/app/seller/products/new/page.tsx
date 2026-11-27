"use client";
export default function ManageProductsPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex justify-between items-center mb-6">
           <h1 className="text-2xl font-black">Manage <span className="text-[#e8c36a]">Products</span></h1>
           <a href="/seller/add-product" className="bg-[#e8c36a] text-black font-bold px-4 py-2 rounded-lg text-sm">+ Add New</a>
        </div>
        <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 text-center">
          <p className="text-zinc-500 text-sm py-10">No products yet. Click "Add New" to start uploading.</p>
        </div>
      </div>
    </div>
  );
}