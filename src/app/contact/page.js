export default function ContactPage() {
  const contactItems = [
    {
      id: 1,
      icon: "📞",
      title: "Telefon",
      value: "+998 (90) 787-66-65",
    },
    {
      id: 2,
      icon: "✉️",
      title: "Email",
      value: "isfandiyorbekmahammadjonov@gmail.com",
    },
    {
      id: 3,
      icon: "📍",
      title: "Manzil",
      value: "Farg'ona, O'zbekiston",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12 md:py-20">
      <section className="space-y-10 max-w-4xl mx-auto">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold font-heading text-slate-100">
            Aloqa
          </h1>
          <div className="w-16 h-1 bg-slate-700 rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 gap-6">
          {contactItems.map((item) => (
            <div
              key={item.id}
              className="bg-slate-900 border border-slate-800 p-6 rounded-xl space-y-3"
            >
              <div className="w-10 h-10 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-200">
                {item.icon}
              </div>
              <div>
                <h3 className="text-xs uppercase tracking-wider text-slate-400 font-medium">
                  {item.title}
                </h3>
                <p className="text-base font-semibold text-slate-100 mt-1 break-words">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
