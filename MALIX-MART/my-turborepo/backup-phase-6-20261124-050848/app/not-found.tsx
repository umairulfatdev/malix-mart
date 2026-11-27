import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#0a0a0a] text-white px-4">
      <h1 className="text-8xl font-extrabold text-[#f5c518] mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
      <p className="text-[#a1a1aa] mb-8">The page you are looking for doesn't exist.</p>
      <Link href="/" className="bg-[#f5c518] text-black font-bold py-3 px-8 rounded-full hover:bg-[#d4a911] transition">
        Go Home
      </Link>
    </div>
  );
}