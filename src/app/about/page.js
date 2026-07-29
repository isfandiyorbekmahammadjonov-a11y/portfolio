import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <section className="space-y-10">
        {/* Sarlavha - Navbardagi Isfandiyor.dev bilan bir xil vertikal chiziqda */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold font-heading text-slate-100">
            Men haqimda
          </h1>
          <div className="w-16 h-1 bg-slate-700 rounded-full"></div>
        </div>

        {/* Home dagi kabi to'liq kenglik bo'yicha chekkalarga taqaladi */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          {/* Chap taraf: Rasm (Home sahifasidagi rasm bilan bir xil o'lcham va o'rinda) */}
          <div className="flex-1 flex justify-start">
            <div className="relative w-[280px] h-[320px] sm:w-[320px] sm:h-[360px] rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
              <Image
                src="/unsplash.png"
                alt="Isfandiyor - About image"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* O'ng taraf: Matnlar */}
          <div className="flex-1 space-y-4 text-slate-300 leading-relaxed">
            <p>
              Salom! Mening ismim{" "}
              <span className="text-white font-semibold">Isfandiyor</span>. Men
              zamonaviy veb-texnologiyalarga va dasturlashga juda qiziqaman.
            </p>

            <p>
              Asosiy yo'nalishim{" "}
              <span className="text-white font-semibold">
                Frontend Software Development
              </span>{" "}
              bo'lib, murakkab va foydalanuvchilar uchun qulay bo'lgan
              interfeyslarni yaratish ustida ishlayman.
            </p>

            <p>
              Loyihalarimda asosan{" "}
              <span className="text-slate-100 font-mono text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800">
                HTML
              </span>
              ,{" "}
              <span className="text-slate-100 font-mono text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800">
                CSS
              </span>
              ,{" "}
              <span className="text-slate-100 font-mono text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800">
                JavaScript
              </span>
              ,{" "}
              <span className="text-slate-100 font-mono text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800">
                React
              </span>
              ,{" "}
              <span className="text-slate-100 font-mono text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800">
                Next.js
              </span>{" "}
              va{" "}
              <span className="text-slate-100 font-mono text-sm bg-slate-900 px-2 py-1 rounded border border-slate-800">
                Tailwind CSS
              </span>{" "}
              texnologiyalaridan foydalanaman.
            </p>

            <p>
              Maqsadim — doimiy ravishda o'z bilimlarimni oshirib borish hamda
              real loyihalarda sifatli va toza kod yozish.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
