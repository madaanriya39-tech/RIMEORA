type Page = string;

interface MysteryJarsProps {
  navigate: (page: Page) => void;
  addToCart: () => void;
}

const jars = [
  {
    tier: "MINI JAR",
    tagline: "The Perfect Introduction",
    price: 499,
    desc: "2–3 carefully curated anti-tarnish pieces. Perfect for trying your first mystery.",
    pieces: "2–3 pieces",
    value: "Worth ₹900+",
    img: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=600&h=700&fit=crop&auto=format",
    accent: "#B59663",
  },
  {
    tier: "CLASSIC JAR",
    tagline: "Most Popular",
    price: 999,
    desc: "4–5 stunning anti-tarnish pieces — a mix of necklaces, earrings, and more.",
    pieces: "4–5 pieces",
    value: "Worth ₹2000+",
    img: "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=600&h=700&fit=crop&auto=format",
    accent: "#B59663",
    featured: true,
  },
  {
    tier: "LUXE JAR",
    tagline: "For the True Collector",
    price: 1799,
    desc: "6–8 premium anti-tarnish pieces. Our most indulgent mystery experience.",
    pieces: "6–8 pieces",
    value: "Worth ₹4000+",
    img: "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=600&h=700&fit=crop&auto=format",
    accent: "#B59663",
  },
];

export default function MysteryJars({ navigate, addToCart }: MysteryJarsProps) {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center text-center px-4 py-20"
        style={{ backgroundColor: "#26221E" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1772987273687-4866382c146f?w=1800&h=900&fit=crop&auto=format')" }}
        />
        <div className="relative z-10">
          <p className="text-xs tracking-[0.4em] mb-5" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
            RIMEORA SIGNATURE
          </p>
          <h1 className="text-5xl lg:text-7xl leading-[1.05] mb-6"
            style={{ fontFamily: "var(--font-serif)", color: "#F7F1E8" }}>
            A Little Mystery.<br /><em>A Lot of Sparkle.</em>
          </h1>
          <p className="text-sm max-w-lg mx-auto opacity-60 leading-relaxed"
            style={{ color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
            Choose your jar. Discover the surprise. Every Mystery Jar is packed with curated anti-tarnish jewellery,
            beautifully wrapped and ready to delight.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4" style={{ backgroundColor: "#E9DED0" }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>HOW IT WORKS</p>
          <h2 className="text-3xl mb-12" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>The Mystery Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "CHOOSE YOUR JAR", desc: "Pick from Mini, Classic, or Luxe based on how much sparkle you want." },
              { step: "02", title: "WE CURATE", desc: "Our team handpicks premium anti-tarnish pieces just for you." },
              { step: "03", title: "DISCOVER & DELIGHT", desc: "Open your jar and unbox a curated jewellery surprise." },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <p className="text-5xl mb-4 opacity-20" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>{s.step}</p>
                <p className="text-xs tracking-[0.2em] font-semibold mb-2" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{s.title}</p>
                <p className="text-sm opacity-60 leading-relaxed" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jar cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>CHOOSE YOUR MYSTERY</p>
          <h2 className="text-3xl lg:text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Pick Your Jar</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {jars.map((jar) => (
            <div
              key={jar.tier}
              className="relative border overflow-hidden"
              style={{
                borderColor: jar.featured ? "#B59663" : "#E9DED0",
                backgroundColor: jar.featured ? "#26221E" : "#F7F1E8",
              }}
            >
              {jar.featured && (
                <div className="text-center py-2 text-[10px] tracking-[0.25em] font-semibold"
                  style={{ backgroundColor: "#B59663", color: "#26221E", fontFamily: "var(--font-sans)" }}>
                  MOST POPULAR
                </div>
              )}
              <div className="relative overflow-hidden" style={{ aspectRatio: "4/3", backgroundColor: "#E9DED0" }}>
                <img src={jar.img} alt={jar.tier} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "rgba(38,34,30,0.2)" }} />
              </div>
              <div className="p-6">
                <p className="text-[10px] tracking-[0.3em] mb-1" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
                  {jar.tier}
                </p>
                <p className="text-sm mb-3 opacity-60 italic"
                  style={{ color: jar.featured ? "#F7F1E8" : "#26221E", fontFamily: "var(--font-serif)" }}>
                  {jar.tagline}
                </p>
                <p className="text-sm mb-4 opacity-60 leading-relaxed"
                  style={{ color: jar.featured ? "#F7F1E8" : "#26221E", fontFamily: "var(--font-sans)" }}>
                  {jar.desc}
                </p>
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-2xl font-semibold" style={{ fontFamily: "var(--font-serif)", color: jar.featured ? "#F7F1E8" : "#26221E" }}>
                    ₹{jar.price}
                  </span>
                  <span className="text-xs opacity-40" style={{ color: jar.featured ? "#F7F1E8" : "#26221E", fontFamily: "var(--font-sans)" }}>
                    {jar.value}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-5 text-xs"
                  style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" stroke="#B59663" strokeWidth="1" />
                    <path d="M4.5 7l2 2 3-3" stroke="#B59663" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                  {jar.pieces} of curated anti-tarnish jewellery
                </div>
                <button
                  onClick={addToCart}
                  className="w-full py-3 text-xs tracking-[0.2em] font-semibold transition-opacity hover:opacity-80"
                  style={{
                    backgroundColor: jar.featured ? "#B59663" : "#26221E",
                    color: "#F7F1E8",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  ADD TO BAG
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="py-12 px-4 text-center border-t" style={{ borderColor: "#E9DED0" }}>
        <p className="text-sm opacity-60 mb-3" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Have questions about Mystery Jars?
        </p>
        <button
          onClick={() => navigate("faq")}
          className="text-xs tracking-[0.2em] font-semibold underline underline-offset-4"
          style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}
        >
          READ OUR FAQ
        </button>
      </section>
    </div>
  );
}
