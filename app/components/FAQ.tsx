"use client";

import { useState } from "react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: "tt",
    question: "Apakah bisa tukar tambah?",
    answer:
      "Tentu saja! Kami menerima layanan tukar tambah dengan harga yang kompetitif. Silakan bawa mobil lama Anda ke dealer kami untuk dilakukan pengecekan kondisi.",
  },
  {
    id: "kredit",
    question: "Bagaimana proses kredit?",
    answer:
      "Proses kredit sangat mudah. Kami bekerja sama dengan berbagai lembaga pembiayaan terkemuka. Cukup siapkan dokumen KTP, KK, dan NPWP, tim kami akan membantu proses approval Anda.",
  },
  {
    id: "garansi",
    question: "Apakah mobil mendapatkan garansi?",
    answer:
      "Ya, setiap unit mobil yang kami jual telah melewati proses inspeksi ketat dan dilengkapi dengan garansi mesin serta transmisi selama 1 tahun atau 20.000 km.",
  },
];

function FAQItem({ item }: { item: FAQItem }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/30 overflow-hidden">
      <button
        id={`faq-btn-${item.id}`}
        aria-expanded={open}
        aria-controls={`faq-answer-${item.id}`}
        className="w-full flex items-center justify-between cursor-pointer p-6 text-left"
        onClick={() => setOpen(!open)}
      >
        <span
          className="font-semibold text-on-surface"
          style={{ fontFamily: "var(--font-montserrat)", fontSize: "18px", lineHeight: "1.6" }}
        >
          {item.question}
        </span>
        <span
          className="material-symbols-outlined transition-transform duration-300 flex-shrink-0 ml-4 text-on-surface-variant"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>
      {open && (
        <div
          id={`faq-answer-${item.id}`}
          className="px-6 pb-6"
          style={{ fontFamily: "var(--font-montserrat)", fontSize: "16px", lineHeight: "1.6" }}
        >
          <p className="text-on-surface-variant">{item.answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 md:py-32 bg-surface">
      <div className="max-w-3xl mx-auto px-5 md:px-20">
        <div className="text-center mb-16">
          <span
            className="text-primary tracking-widest uppercase mb-4 block text-[12px] font-semibold"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            FAQ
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
            Pertanyaan yang Sering Diajukan
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <FAQItem key={faq.id} item={faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
