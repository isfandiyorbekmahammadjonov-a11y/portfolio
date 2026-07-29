import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <section className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-block px-3 py-1 rounded-md bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono">
            Frontend Software Developer
          </div>

          <h1 className="text-4xl md:text-5xl font-bold font-heading text-slate-100 leading-tight">
            Salom, Men <br />
            <span className="text-slate-300">Isfandiyor</span>
          </h1>

          <p className="text-slate-400 text-base leading-relaxed max-w-lg">
            Zamonaviy va qulay veb-ilovalarni yarataman. React, Next.js hamda
            JavaScript texnologiyalari yordamida sifatli platformalar va
            servislar ishlab chiqaman.
          </p>

          <div>
            <Link
              href="/about"
              className="inline-block px-6 py-3 bg-slate-100 hover:bg-white text-slate-900 font-medium rounded-lg transition duration-200"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* O'ng taraf: Hero Rasm */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="relative w-[280px] h-[320px] sm:w-[320px] sm:h-[360px] rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
            <Image
              src="/unsplash.png"
              alt="Isfandiyor - Hero image"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
