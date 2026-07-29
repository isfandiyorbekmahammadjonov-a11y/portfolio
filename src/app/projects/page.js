import Image from "next/image";

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Blogify",
      description:
        "Maqolalar va blog postlarini yaratish, tahrirlash hamda ulashish uchun mo'ljallangan qulay platforma.",
      image: "/blogify.png",
      link: "https://blogify-isfandiyorr.netlify.app",
    },
    {
      id: 2,
      title: "Unsplash Gallery",
      description:
        "Rasmlarni qidirish, yuklab olish va saqlash imkonini beruvchi interaktiv galereya ilovasi.",
      image: "/unsplash.png",
      link: "https://unsplash-isfandiyor.netlify.app",
    },
    {
      id: 3,
      title: "Finance Tracker",
      description:
        "Daromad va xarajatlarni hisoblab boruvchi, kirim-chiqim statistikalarini ko'rsatuvchi moliya paneli.",
      image: "/trackker.png",
      link: "https://expence-trackker.netlify.app",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <section className="space-y-10">
        {/* Sarlavha */}
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold font-heading text-slate-100">
            Loyihalarim
          </h1>
          <div className="w-16 h-1 bg-slate-700 rounded-full"></div>
        </div>

        {/* Loyihalar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-slate-700 transition duration-300 flex flex-col"
            >
              {/* Rasm */}
              <div className="relative h-48 w-full bg-slate-950">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>

              {/* Matn va Havola */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-xl font-bold font-heading text-slate-100">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Netlify Havolasi */}
                <div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg border border-slate-700 transition duration-200"
                  >
                    <span>Netlify'da ko'rish</span>
                    <svg
                      className="w-3.5 h-3.5 fill-current"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14 3h7v7h-2V6.414l-9.293 9.293-1.414-1.414L17.586 5H14V3z" />
                      <path d="M5 5h5V3H5c-1.103 0-2 .897-2 2v14c0 1.103.897 2 2 2h14c1.103 0 2-.897 2-2v-5h-2v5H5V5z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
