import Image from "next/image";

interface Car {
  id: string;
  name: string;
  desc: string;
  tag: string;
  tagVariant: "default" | "premium";
  img: string;
  waText: string;
}

const cars: Car[] = [
  {
    id: "avanza",
    name: "Toyota Avanza",
    desc: "Mobil keluarga andalan dengan kenyamanan ekstra.",
    tag: "Mobil Keluarga",
    tagVariant: "default",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuUKUQhM0P7EXLkknMziaSdI-yuTx6C1T983muov7nB07taIV0o_MPgYqzRBXas1O8-m0IFLg_pJwdh74Be3iFCGzffHSwOzqQccUwhBzBs2WM-ajU5vj45HCYHloE9wt_z1aZ82cT3-oreDxrh7EUCfLvQPl3SFOg_4weIJsA8hW0dPAwYO4pyv2-WyK2cCFvN9UqhwSOq1XFEeMrYbiiNbcDOxLyanJ_WC4-mnj25WMWs-S3GX4Bi_j8nQgavuTwro-uNbLvwfo",
    waText: "Halo, saya tertarik dengan Toyota Avanza.",
  },
  {
    id: "xpander",
    name: "Mitsubishi Xpander",
    desc: "Desain modern dan futuristik untuk keluarga aktif.",
    tag: "Mobil Keluarga",
    tagVariant: "default",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9l2X-2ORSmKvZ0AZ2zJ0sXrvg85dK2rd8ZtprjOX9yNMtR2JfGpjlltBSAJhgSKNM0Xxezsf0fg6S-GYrGxUcD0mtlWHglaRlwv-5Pmq46Xvb0p09PhHZL7bMIv09Kkh1MsUGhCTLeLcIuY1gjq2oDpLHYvr9mOpqX3hRnixLNklnK3PdxNfX-8k2GTBYxwFoEvqwZTeLIDN4dIM4sF3-NgCDb3lIQuvLFEdeoY8RungfMc9hOr79UcPkXNmQ_vuHSSZgHQLfILE",
    waText: "Halo, saya tertarik dengan Mitsubishi Xpander.",
  },
  {
    id: "innova",
    name: "Toyota Innova",
    desc: "Kenyamanan kelas atas untuk perjalanan keluarga Anda.",
    tag: "Premium",
    tagVariant: "premium",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxurbSZmGOi_DeE4cfR-j3FZlrC1ryWgImqWq9cgFeLhW84ZgXQEnFmRR-8XzZyk2zs-ComJRscUB1SxMlugVBm4v3Tv5pLbMObxSS-kjPdZNMRGIVqG-qz5Ia_3ypROfv1-DYILy08qGX8mUQblkT_A2yvCJF1Elo9YUoGinynnuJVmfsr630Vb_Gq4ZgQOTqN8AYkagyEQpIEuZFXpmDGhki-q_0FJzDoCiFCuhGqat2tctnjahUUNwfSw-m4Lc8FtTKm7LQToY",
    waText: "Halo, saya tertarik dengan Toyota Innova.",
  },
  {
    id: "ertiga",
    name: "Suzuki Ertiga",
    desc: "Pilihan cerdas dengan kabin luas dan hemat bahan bakar.",
    tag: "Mobil Keluarga",
    tagVariant: "default",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBuUKUQhM0P7EXLkknMziaSdI-yuTx6C1T983muov7nB07taIV0o_MPgYqzRBXas1O8-m0IFLg_pJwdh74Be3iFCGzffHSwOzqQccUwhBzBs2WM-ajU5vj45HCYHloE9wt_z1aZ82cT3-oreDxrh7EUCfLvQPl3SFOg_4weIJsA8hW0dPAwYO4pyv2-WyK2cCFvN9UqhwSOq1XFEeMrYbiiNbcDOxLyanJ_WC4-mnj25WMWs-S3GX4Bi_j8nQgavuTwro-uNbLvwfo",
    waText: "Halo, saya tertarik dengan Suzuki Ertiga.",
  },
  {
    id: "mobilio",
    name: "Honda Mobilio",
    desc: "Performa tangguh dan desain sporty untuk perjalanan Anda.",
    tag: "Mobil Keluarga",
    tagVariant: "default",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA9l2X-2ORSmKvZ0AZ2zJ0sXrvg85dK2rd8ZtprjOX9yNMtR2JfGpjlltBSAJhgSKNM0Xxezsf0fg6S-GYrGxUcD0mtlWHglaRlwv-5Pmq46Xvb0p09PhHZL7bMIv09Kkh1MsUGhCTLeLcIuY1gjq2oDpLHYvr9mOpqX3hRnixLNklnK3PdxNfX-8k2GTBYxwFoEvqwZTeLIDN4dIM4sF3-NgCDb3lIQuvLFEdeoY8RungfMc9hOr79UcPkXNmQ_vuHSSZgHQLfILE",
    waText: "Halo, saya tertarik dengan Honda Mobilio.",
  },
];

function CarCard({ car }: { car: Car }) {
  const tagClass =
    car.tagVariant === "premium"
      ? "bg-primary-container/90 text-on-primary-container premium-border"
      : "bg-surface-container-highest/90 text-on-surface";

  return (
    <div className="bg-surface-container-lowest rounded-xl overflow-hidden ambient-shadow hover-lift group border border-outline-variant/20 cursor-pointer">
      <div className="relative h-64 overflow-hidden bg-surface-variant">
        <Image
          src={car.img}
          alt={car.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div
          className={`absolute top-4 left-4 backdrop-blur px-3 py-1 rounded-full text-[10px] font-semibold ${tagClass}`}
          style={{ fontFamily: "var(--font-inter)" }}
        >
          {car.tag}
        </div>
      </div>
      <div className="p-8">
        <h3
          className="text-on-surface mb-2"
          style={{ fontFamily: "var(--font-playfair)", fontSize: "24px", lineHeight: "1.4", fontWeight: 500 }}
        >
          {car.name}
        </h3>
        <p
          className="text-on-surface-variant mb-6 h-12"
          style={{ fontFamily: "var(--font-montserrat)", fontSize: "14px", lineHeight: "1.5" }}
        >
          {car.desc}
        </p>
        <a
          href={`https://wa.me/62851941828?text=${encodeURIComponent(car.waText)}`}
          target="_blank"
          rel="noopener"
          className="w-full bg-secondary text-on-primary py-3 rounded font-semibold flex items-center justify-center gap-2 hover:bg-secondary/90 transition-colors"
          style={{ fontFamily: "var(--font-montserrat)", fontSize: "14px" }}
        >
          <span className="material-symbols-outlined text-[18px]">directions_car</span>
          Tanya Unit Ini
        </a>
      </div>
    </div>
  );
}

export default function KoleksiMobil() {
  return (
    <section id="koleksi" className="py-24 md:py-32 bg-surface-container-lowest">
      <div className="max-w-[1440px] mx-auto px-5 md:px-20">
        <div className="text-center mb-16">
          <span
            className="text-primary tracking-widest uppercase mb-4 block text-[12px] font-semibold"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Koleksi Kami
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
            Pilihan Elegan untuk Keluarga
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}
