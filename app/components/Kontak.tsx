const contactInfo = [
  {
    icon: "call",
    label: "WhatsApp/Telepon",
    value: "0851941828",
    href: "https://wa.me/62851941828",
  },
  {
    icon: "language",
    label: "Website",
    value: "lumaspace.web.id",
    href: "https://lumaspace.web.id",
  },
  {
    icon: "share",
    label: "Instagram",
    value: "@lumaspace.web.id",
    href: "#",
  },
];

const ctaButtons = [
  {
    href: "https://wa.me/62851941828",
    icon: "chat",
    label: "Chat WhatsApp",
    className: "bg-emerald-accent text-on-primary hover:bg-emerald-accent/90",
  },
  {
    href: "https://lumaspace.web.id",
    icon: "public",
    label: "Kunjungi Website",
    className: "bg-secondary text-on-primary hover:bg-secondary/90",
  },
  {
    href: "#",
    icon: "photo_camera",
    label: "Lihat Instagram",
    className: "premium-border bg-transparent text-primary hover:bg-primary/5",
  },
];

export default function Kontak() {
  return (
    <section id="kontak" className="py-24 md:py-32 bg-surface">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="bg-surface-container-highest rounded-xl p-8 md:p-16 shadow-sm border border-outline-variant/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2
                className="text-on-surface mb-8"
                style={{
                  fontFamily: "var(--font-playfair)",
                  fontSize: "clamp(32px, 5vw, 48px)",
                  fontWeight: 600,
                  lineHeight: 1.2,
                }}
              >
                Hubungi Kami
              </h2>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.icon} className="flex items-center gap-4">
                    <span className="material-symbols-outlined text-primary">{item.icon}</span>
                    <div>
                      <p
                        className="text-on-surface-variant uppercase text-[12px] tracking-[0.1em] font-semibold"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="font-semibold text-on-surface"
                        style={{ fontFamily: "var(--font-montserrat)", fontSize: "18px", lineHeight: "1.6" }}
                      >
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col justify-center gap-4">
              {ctaButtons.map((btn) => (
                <a
                  key={btn.label}
                  href={btn.href}
                  target={btn.href.startsWith("http") ? "_blank" : undefined}
                  rel={btn.href.startsWith("http") ? "noopener" : undefined}
                  className={`px-8 py-4 rounded font-semibold text-center flex items-center justify-center gap-2 transition-all ${btn.className}`}
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  <span className="material-symbols-outlined">{btn.icon}</span>
                  {btn.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
