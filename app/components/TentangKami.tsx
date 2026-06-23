import Image from "next/image";

const ABOUT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCxurbSZmGOi_DeE4cfR-j3FZlrC1ryWgImqWq9cgFeLhW84ZgXQEnFmRR-8XzZyk2zs-ComJRscUB1SxMlugVBm4v3Tv5pLbMObxSS-kjPdZNMRGIVqG-qz5Ia_3ypROfv1-DYILy08qGX8mUQblkT_A2yvCJF1Elo9YUoGinynnuJVmfsr630Vb_Gq4ZgQOTqN8AYkagyEQpIEuZFXpmDGhki-q_0FJzDoCiFCuhGqat2tctnjahUUNwfSw-m4Lc8FtTKm7LQToY";

export default function TentangKami() {
  return (
    <section id="tentang" className="py-24 md:py-32 bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative rounded-xl overflow-hidden h-96 shadow-lg">
            <Image
              src={ABOUT_IMG}
              alt="Tentang Luma Space Auto"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-primary/10" />
          </div>

          {/* Text */}
          <div>
            <span
              className="text-primary tracking-widest uppercase mb-4 block text-[12px] font-semibold"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Tentang Kami
            </span>
            <h2
              className="text-on-surface mb-6"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "clamp(32px, 5vw, 48px)",
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              Modern, Terang, dan Profesional
            </h2>
            <p
              className="text-on-surface-variant mb-8"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "18px", lineHeight: "1.6" }}
            >
              Luma Space Auto hadir sebagai contoh tampilan dealer mobil lokal yang modern, terang,
              dan profesional. Kami mengutamakan kesan premium, kemudahan informasi, dan komunikasi
              cepat untuk calon pelanggan. Untuk informasi lebih lanjut, silakan hubungi kami melalui
              WhatsApp, Instagram, atau kunjungi website resmi kami.
            </p>
            <div className="flex gap-4">
              <a
                href="https://wa.me/62851941828"
                target="_blank"
                rel="noopener"
                className="bg-secondary text-on-primary px-6 py-3 rounded font-semibold hover:bg-secondary/90 transition-all"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                Hubungi Kami
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
