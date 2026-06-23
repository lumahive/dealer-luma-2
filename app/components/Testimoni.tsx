const testimonials = [
  {
    id: "budi",
    initial: "B",
    name: "Budi Santoso",
    role: "Wirausaha",
    rating: 5,
    text: "\"Pelayanan sangat ramah dan mobilnya benar-benar premium! Proses cepat dan tidak berbelit.\"",
  },
  {
    id: "siti",
    initial: "S",
    name: "Siti Rahma",
    role: "Ibu Rumah Tangga",
    rating: 5,
    text: "\"Pilihan mobil keluarganya sangat lengkap. Kondisi unit sangat terawat seperti baru. Terima kasih Luma Space!\"",
  },
  {
    id: "andi",
    initial: "A",
    name: "Andi Pratama",
    role: "Pegawai Swasta",
    rating: 4,
    text: "\"Admin WhatsApp sangat responsif membalas pertanyaan. Berkunjung ke dealer juga nyaman sekali tempatnya.\"",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex text-primary mb-4">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="material-symbols-outlined text-[20px]"
          style={{ fontVariationSettings: i < count ? "'FILL' 1" : "'FILL' 0" }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default function Testimoni() {
  return (
    <section id="testimoni" className="py-24 md:py-32 bg-surface-container-lowest">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="text-center mb-16">
          <span
            className="text-primary tracking-widest uppercase mb-4 block text-[12px] font-semibold"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Testimoni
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
            Apa Kata Pelanggan Kami
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-surface p-8 rounded-xl border border-outline-variant/30 ambient-shadow"
            >
              <StarRating count={t.rating} />
              <p
                className="text-on-surface-variant italic mb-6"
                style={{ fontFamily: "var(--font-montserrat)", fontSize: "16px", lineHeight: "1.6" }}
              >
                {t.text}
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 bg-surface-container-highest rounded-full flex items-center justify-center text-primary font-semibold"
                  style={{ fontFamily: "var(--font-playfair)", fontSize: "24px" }}
                  aria-hidden="true"
                >
                  {t.initial}
                </div>
                <div>
                  <p
                    className="font-semibold text-on-surface"
                    style={{ fontFamily: "var(--font-montserrat)", fontSize: "16px" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-on-surface-variant text-[12px] tracking-[0.1em] uppercase"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
