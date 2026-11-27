import Link from "next/link";

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[#090909] px-4 py-12 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px]">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black text-white">Join Our <span className="text-[#e8c36a]">Team</span></h1>
          <p className="mt-2 text-zinc-400">Build the future of e-commerce with us.</p>
        </div>
        <div className="space-y-4">
          {[
            { title: "Frontend Developer", type: "Full Time", location: "Lahore / Remote" },
            { title: "Digital Marketing Specialist", type: "Full Time", location: "Lahore" },
            { title: "Customer Support Agent", type: "Part Time", location: "Remote" },
          ].map((job, i) => (
            <div key={i} className="bg-[#111] border border-white/[.08] rounded-xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-[#e8c36a] transition">
              <div>
                <h3 className="text-lg font-bold text-white">{job.title}</h3>
                <p className="text-sm text-zinc-500">{job.type} • {job.location}</p>
              </div>
              <button className="bg-[#191919] border border-white/[.1] text-white text-sm font-bold px-6 py-2 rounded-lg hover:bg-[#222] transition">Apply Now</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}