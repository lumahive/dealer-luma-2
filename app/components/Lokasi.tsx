export default function Lokasi() {
  return (
    <section id="lokasi" className="py-24 md:py-32 bg-surface-container-low">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="text-center mb-16">
          <span
            className="text-primary tracking-widest uppercase mb-4 block text-[12px] font-semibold"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Kunjungi Kami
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
            Lokasi Dealer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden">
          {/* Map placeholder */}
          <div className="h-96 bg-surface-variant flex items-center justify-center p-8">
            <div className="text-center">
              <span className="material-symbols-outlined text-4xl text-outline mb-2 block">
                map
              </span>
              <p
                className="text-on-surface-variant"
                style={{ fontFamily: "var(--font-montserrat)", fontSize: "16px" }}
              >
                Google Map Placeholder
              </p>
            </div>
          </div>

          {/* Info */}
          <div className="p-8 md:p-12">
            <h3
              className="text-on-surface mb-6"
              style={{
                fontFamily: "var(--font-playfair)",
                fontSize: "32px",
                lineHeight: "1.3",
                fontWeight: 600,
              }}
            >
              Luma Space Auto
            </h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary mt-1">location_on</span>
                <div>
                  <p
                    className="text-on-surface-variant uppercase mb-1 text-[12px] font-semibold tracking-[0.1em]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Alamat
                  </p>
                  <p
                    className="text-on-surface"
                    style={{ fontFamily: "var(--font-montserrat)", fontSize: "18px", lineHeight: "1.6" }}
                  >
                    Jl. Otomotif Raya No. 123,
                    <br />
                    Jakarta Selatan, 12345
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="material-symbols-outlined text-primary mt-1">schedule</span>
                <div>
                  <p
                    className="text-on-surface-variant uppercase mb-1 text-[12px] font-semibold tracking-[0.1em]"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Jam Operasional
                  </p>
                  <p
                    className="text-on-surface"
                    style={{ fontFamily: "var(--font-montserrat)", fontSize: "16px", lineHeight: "1.6" }}
                  >
                    Senin - Jumat: 08:00 - 18:00
                  </p>
                  <p
                    className="text-on-surface"
                    style={{ fontFamily: "var(--font-montserrat)", fontSize: "16px", lineHeight: "1.6" }}
                  >
                    Sabtu - Minggu: 09:00 - 16:00
                  </p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/62851941828"
              target="_blank"
              rel="noopener"
              className="inline-block mt-8 premium-border bg-transparent text-primary px-8 py-3 rounded font-semibold text-center hover:bg-primary/5 transition-all"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              Buat Janji Temu
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
