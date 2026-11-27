import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#090909] text-white px-4">
      <h1 className="text-9xl font-black text-[#e8c36a] mb-4">404</h1>
      <h2 className="text-2xl font-bold mb-2">Page Not Found</h2>
      <p className="text-zinc-500 mb-8 text-center max-w-md">The page you are looking for doesn't exist or has been moved.</p>
      <Link href="/" className="bg-[#e8c36a] text-black font-bold py-3 px-8 rounded-lg hover:brightness-110 transition">
        Go Back Home
      </Link>
    </div>
  );
}