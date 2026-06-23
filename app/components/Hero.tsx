import Image from "next/image";

const HERO_BG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCxurbSZmGOi_DeE4cfR-j3FZlrC1ryWgImqWq9cgFeLhW84ZgXQEnFmRR-8XzZyk2zs-ComJRscUB1SxMlugVBm4v3Tv5pLbMObxSS-kjPdZNMRGIVqG-qz5Ia_3ypROfv1-DYILy08qGX8mUQblkT_A2yvCJF1Elo9YUoGinynnuJVmfsr630Vb_Gq4ZgQOTqN8AYkagyEQpIEuZFXpmDGhki-q_0FJzDoCiFCuhGqat2tctnjahUUNwfSw-m4Lc8FtTKm7LQToY";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative w-full min-h-[90vh] flex items-center pt-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-surface/40 z-10 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/80 to-transparent z-10 md:w-2/3" />
        <Image
          src={HERO_BG}
          alt="Hero Background – premium family car"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-[1440px] mx-auto px-5 md:px-20 py-16 md:py-24">
        <div className="max-w-3xl">
          <span className="inline-block px-3 py-1 bg-primary-container text-on-primary-container text-[12px] tracking-[0.1em] font-semibold rounded-full mb-6 uppercase"
            style={{ fontFamily: "var(--font-inter)" }}>
            Luminous Heritage
          </span>

          <h1
            className="text-on-surface mb-6 leading-tight"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "clamp(32px, 6vw, 64px)",
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            Temukan Mobil Keluarga Impian Anda dengan Tampilan Premium
          </h1>

          <p
            className="text-on-surface-variant mb-10 max-w-2xl"
            style={{ fontFamily: "var(--font-montserrat)", fontSize: "18px", lineHeight: "1.6" }}
          >
            Dealer mobil lokal terpercaya untuk kebutuhan keluarga Indonesia.
            Pilihan mobil nyaman, elegan, dan siap membantu perjalanan harian Anda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/62851941828"
              className="bg-emerald-accent text-on-primary px-8 py-4 rounded font-semibold text-center flex items-center justify-center gap-2 hover:bg-emerald-accent/90 transition-all hover-lift"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              <span className="material-symbols-outlined">chat</span>
              Hubungi via WhatsApp
            </a>
            <a
              href="#koleksi"
              className="premium-border bg-transparent text-primary px-8 py-4 rounded font-semibold text-center flex items-center justify-center hover:bg-primary/5 transition-all hover-lift"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Lihat Koleksi Mobil
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
