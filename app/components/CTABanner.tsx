export default function CTABanner() {
  return (
    <section className="py-16 bg-primary-container text-on-primary-container">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        <div>
          <h2
            className="mb-2"
            style={{
              fontFamily: "var(--font-playfair)",
              fontSize: "32px",
              lineHeight: "1.3",
              fontWeight: 600,
            }}
          >
            Butuh Mobil Keluarga yang Nyaman dan Terlihat Premium?
          </h2>
          <p
            className="opacity-90"
            style={{ fontFamily: "var(--font-montserrat)", fontSize: "18px", lineHeight: "1.6" }}
          >
            Tim kami siap membantu Anda menemukan pilihan terbaik.
          </p>
        </div>
        <a
          href="https://wa.me/62851941828"
          target="_blank"
          rel="noopener"
          className="bg-emerald-accent text-on-primary px-8 py-4 rounded font-semibold flex items-center gap-2 hover:bg-emerald-accent/90 transition-all whitespace-nowrap hover-lift"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          <span className="material-symbols-outlined">chat</span>
          Chat WhatsApp Sekarang
        </a>
      </div>
    </section>
  );
}
