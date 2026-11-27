export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#090909] text-white px-4">
      <div className="text-7xl mb-6">🛠️</div>
      <h1 className="text-4xl font-black text-white mb-4">Under <span className="text-[#e8c36a]">Maintenance</span></h1>
      <p className="text-zinc-500 mb-8 text-center max-w-md">We are currently performing scheduled maintenance. We'll be back online shortly. Thank you for your patience.</p>
      <a href="mailto:support@malixmart.com" className="bg-[#111] border border-white/[.1] text-[#e8c36a] font-bold py-3 px-8 rounded-lg hover:bg-[#191919] transition">
        Contact Support
      </a>
    </div>
  );
}