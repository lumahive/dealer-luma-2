const features = [
  {
    icon: "family_restroom",
    label: "Pilihan mobil keluarga populer",
  },
  {
    icon: "chat_bubble",
    label: "Konsultasi mudah via WhatsApp",
  },
  {
    icon: "verified",
    label: "Tampilan dealer premium dan terpercaya",
  },
  {
    icon: "directions_car",
    label: "Cocok untuk kebutuhan harian keluarga",
  },
  {
    icon: "volunteer_activism",
    label: "Proses tanya unit cepat dan ramah",
  },
];

export default function Keunggulan() {
  return (
    <section id="keunggulan" className="py-24 md:py-32 bg-surface">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="text-center mb-16">
          <span
            className="text-primary tracking-widest uppercase mb-4 block text-[12px] font-semibold"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Keunggulan
          </span>
          <h2
            className="text-on-surface"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(32px, 5vw, 48px)",
              fontWeight: 600,
              lineHeight: 1.2,
            }}
          >
            Mengapa Memilih Luma Space Auto?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {features.map((f) => (
            <div
              key={f.icon}
              className="flex flex-col items-center text-center p-6 rounded-xl bg-surface-container-low hover-lift cursor-default"
            >
              <span className="material-symbols-outlined text-primary text-3xl mb-4">
                {f.icon}
              </span>
              <p
                className="text-on-surface font-semibold"
                style={{ fontFamily: "var(--font-montserrat)", fontSize: "16px", lineHeight: "1.6" }}
              >
                {f.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
