import Link from "next/link";

export default function Navbar() {
  return (
    <div className="bg-slate-950 border-b border-slate-800/80 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="text-xl font-bold font-heading text-slate-100 hover:text-slate-300 transition"
        >
          Isfandiyor<span className="text-slate-500">.dev</span>
        </Link>

        {/* Desktop Navbar */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-white transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-white transition">
            About
          </Link>
          <Link href="/projects" className="hover:text-white transition">
            Projects
          </Link>
          <Link href="/contact" className="hover:text-white transition">
            Contact
          </Link>
        </nav>
        <details className="md:hidden group relative">
          <summary className="list-none p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer focus:outline-none">
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M4 5h16a1 1 0 010 2H4a1 1 0 110-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2zm0 6h16a1 1 0 010 2H4a1 1 0 010-2z"
              />
            </svg>
          </summary>
          <div className="absolute right-0 top-10 w-48 bg-slate-900 border border-slate-800 rounded-lg shadow-xl p-2 flex flex-col space-y-1 text-sm text-slate-300">
            <Link
              href="/"
              className="px-3 py-2 rounded hover:bg-slate-800 hover:text-white transition"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="px-3 py-2 rounded hover:bg-slate-800 hover:text-white transition"
            >
              About
            </Link>
            <Link
              href="/projects"
              className="px-3 py-2 rounded hover:bg-slate-800 hover:text-white transition"
            >
              Projects
            </Link>
            <Link
              href="/contact"
              className="px-3 py-2 rounded hover:bg-slate-800 hover:text-white transition"
            >
              Contact
            </Link>
          </div>
        </details>
      </div>
    </div>
  );
}
