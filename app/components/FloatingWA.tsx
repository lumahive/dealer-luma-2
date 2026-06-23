export default function FloatingWA() {
  return (
    <a
      href="https://wa.me/62851941828"
      target="_blank"
      rel="noopener"
      aria-label="Chat via WhatsApp"
      className="fixed bottom-8 right-8 z-50 bg-emerald-accent text-on-primary p-4 rounded-full shadow-lg hover:scale-105 transition-transform hover:shadow-xl flex items-center justify-center group cursor-pointer"
    >
      <span className="material-symbols-outlined text-3xl">chat</span>
      <span
        className="absolute right-full mr-4 bg-surface-container-highest text-on-surface px-3 py-1 rounded text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ fontFamily: "var(--font-montserrat)", fontSize: "14px" }}
      >
        Chat Kami
      </span>
    </a>
  );
}
