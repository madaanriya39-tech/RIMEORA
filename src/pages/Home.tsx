import ProductCard from "@/components/ProductCard";

type Page = string;

interface HomeProps {
  navigate: (page: Page) => void;
  addToCart: () => void;
}

const products = [
  {
    id: 1, name: "Layered Chain Necklace", price: 799, originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH",
  },
  {
    id: 2, name: "Celestial Drop Earrings", price: 649, originalPrice: 999,
    image: "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH", isNew: true,
  },
  {
    id: 3, name: "Stackable Ring Set", price: 549, originalPrice: 799,
    image: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH",
  },
  {
    id: 4, name: "Herringbone Bracelet", price: 899, originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH", isNew: true,
  },
];

const newArrivals = [
  {
    id: 5, name: "Luna Pendant Necklace", price: 949, isNew: true,
    image: "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH",
  },
  {
    id: 6, name: "Arc Hoop Earrings", price: 599, isNew: true,
    image: "https://images.unsplash.com/photo-1722410180644-5955f83ec8b1?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH",
  },
  {
    id: 7, name: "Twisted Bangle", price: 749, isNew: true,
    image: "https://images.unsplash.com/photo-1694062045776-f48d9b6de57e?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH",
  },
  {
    id: 8, name: "Pearl Cluster Ring", price: 699, isNew: true,
    image: "https://images.unsplash.com/photo-1722410180670-b6d5a2e704fa?w=600&h=800&fit=crop&auto=format",
    badge: "ANTI-TARNISH",
  },
];

export default function Home({ navigate, addToCart }: HomeProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1553843807-abcd02401fea?w=1800&h=1200&fit=crop&auto=format')",
            backgroundColor: "#E9DED0",
          }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(247,241,232,0.92) 45%, rgba(247,241,232,0.4) 100%)" }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 lg:px-16 py-20">
          <p className="text-xs tracking-[0.35em] mb-5 font-medium" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
            RIMEORA FINE JEWELLERY
          </p>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] mb-6 max-w-lg"
            style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}
          >
            EVERYDAY<br />
            <em>ELEGANCE,</em><br />
            MADE TO LAST.
          </h1>
          <p className="text-sm lg:text-base max-w-sm mb-10 leading-relaxed opacity-70"
            style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
            Anti-tarnish jewellery designed for everyday moments, effortless styling and lasting shine.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate("shop")}
              className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold transition-opacity hover:opacity-80"
              style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
            >
              SHOP JEWELLERY
            </button>
            <button
              onClick={() => navigate("mystery-jars")}
              className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold border transition-all hover:bg-charcoal hover:text-ivory"
              style={{ borderColor: "#26221E", color: "#26221E", fontFamily: "var(--font-sans)", backgroundColor: "transparent" }}
              onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.backgroundColor = "#26221E"; (e.target as HTMLButtonElement).style.color = "#F7F1E8"; }}
              onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.backgroundColor = "transparent"; (e.target as HTMLButtonElement).style.color = "#26221E"; }}
            >
              DISCOVER MYSTERY JARS
            </button>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
<section
  className="py-16 lg:py-20 px-4 sm:px-8"
  style={{ backgroundColor: "#E9DED0" }}
>
  <div className="max-w-7xl mx-auto">

    {/* Section Heading */}
    <div className="text-center mb-10 lg:mb-12">
      <p
        className="text-xs tracking-[0.3em] mb-3"
        style={{
          color: "#B59663",
          fontFamily: "var(--font-sans)",
        }}
      >
        EXPLORE
      </p>

      <h2
        className="text-3xl lg:text-4xl"
        style={{
          fontFamily: "var(--font-serif)",
          color: "#26221E",
        }}
      >
        THE RIMEORA EDIT
      </h2>
    </div>

    {/* Category Cards */}
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
      {[
        {
          label: "NECKLACES",
          img: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=600&h=720&fit=crop&auto=format",
        },
        {
          label: "WATCHES",
          img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&h=720&fit=crop&auto=format",
        },
        {
          label: "BRACELETS",
          img: "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=600&h=720&fit=crop&auto=format",
        },
        {
          label: "EARRINGS",
          img: "https://images.unsplash.com/photo-1722410180687-b05b50922362?w=600&h=720&fit=crop&auto=format",
        },
        {
          label: "RINGS",
          img: "https://images.unsplash.com/photo-1655255114527-d0a834d9a774?w=600&h=720&fit=crop&auto=format",
        },
        {
          label: "MYSTERY JARS",
          img: "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=600&h=720&fit=crop&auto=format",
        },
      ].map((cat) => (
        <button
          key={cat.label}
          onClick={() =>
            navigate(
              cat.label === "MYSTERY JARS"
                ? "mystery-jars"
                : "shop"
            )
          }
          className="group text-center"
        >
          {/* Category Image */}
          <div
            className="relative overflow-hidden rounded-[28px] mb-4"
            style={{
              aspectRatio: "1/1",
              backgroundColor: "#F7F1E8",
            }}
          >
            <img
              src={cat.img}
              alt={cat.label}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Hover Overlay */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  "linear-gradient(to top, rgba(38,34,30,0.25), transparent 60%)",
              }}
            />
          </div>

          {/* Category Name */}
          <p
            className="text-xs tracking-[0.18em] font-semibold"
            style={{
              color: "#26221E",
              fontFamily: "var(--font-sans)",
            }}
          >
            {cat.label}
          </p>
        </button>
      ))}
    </div>
  </div>
</section>

      {/* Anti-Tarnish USP */}
      <section className="py-16 px-4" style={{ backgroundColor: "#E9DED0" }}>
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>OUR PROMISE</p>
          <h2 className="text-3xl lg:text-4xl mb-12" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
            Made to Shine. Made to Stay.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <circle cx="16" cy="16" r="12" stroke="#B59663" strokeWidth="1.5" />
                    <path d="M10 16l4 4 8-8" stroke="#B59663" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ),
                title: "ANTI-TARNISH",
                desc: "Designed for long-lasting shine through every season.",
              },
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="#B59663" strokeWidth="1.5" />
                    <circle cx="16" cy="16" r="4" stroke="#B59663" strokeWidth="1.5" />
                  </svg>
                ),
                title: "EVERYDAY WEAR",
                desc: "Made for effortless styling from morning to night.",
              },
              {
                icon: (
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 4l2.5 8h8.5l-6.8 5 2.6 8-6.8-5-6.8 5 2.6-8-6.8-5h8.5z" stroke="#B59663" strokeWidth="1.5" strokeLinejoin="round" />
                  </svg>
                ),
                title: "QUALITY MATERIALS",
                desc: "Thoughtfully selected for jewellery that lasts.",
              },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center">
                <div className="mb-4">{item.icon}</div>
                <p className="text-xs tracking-[0.25em] font-semibold mb-2" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                  {item.title}
                </p>
                <p className="text-sm opacity-60 max-w-xs" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>CUSTOMER FAVOURITES</p>
            <h2 className="text-3xl lg:text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Most Loved</h2>
          </div>
          <button
            onClick={() => navigate("best-sellers")}
            className="hidden sm:flex items-center gap-2 text-xs tracking-[0.15em] font-medium hover:opacity-60 transition-opacity"
            style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
          >
            VIEW ALL
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M9 1l4 4-4 4M1 5h12" stroke="#26221E" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.id}
              name={p.name}
              price={p.price}
              originalPrice={p.originalPrice}
              image={p.image}
              badge={p.badge}
              onAddToCart={addToCart}
              onNavigate={() => navigate("product")}
            />
          ))}
        </div>
      </section>

      {/* Mystery Jars Section */}
      <section className="py-20 px-4" style={{ backgroundColor: "#26221E" }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-xs tracking-[0.35em] mb-5" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
                SIGNATURE EXPERIENCE
              </p>
              <h2 className="text-4xl lg:text-5xl xl:text-6xl leading-[1.1] mb-6"
                style={{ fontFamily: "var(--font-serif)", color: "#F7F1E8" }}>
                A Little Mystery.<br />
                <em>A Lot of Sparkle.</em>
              </h2>
              <p className="text-sm mb-4 opacity-60 max-w-sm leading-relaxed"
                style={{ color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                Choose your jar. Discover the surprise. Each Mystery Jar is packed with curated anti-tarnish jewellery —
                handpicked, beautifully wrapped, and ready to delight.
              </p>
              <p className="text-sm mb-10 opacity-60 max-w-sm leading-relaxed"
                style={{ color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                Perfect for gifting or treating yourself to something wonderful.
              </p>
              <button
                onClick={() => navigate("mystery-jars")}
                className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold border transition-all hover:opacity-80"
                style={{ borderColor: "#B59663", color: "#B59663", fontFamily: "var(--font-sans)", backgroundColor: "transparent" }}
              >
                EXPLORE MYSTERY JARS
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { tier: "MINI JAR", price: 499, desc: "2–3 pieces", img: "https://images.unsplash.com/photo-1680691051201-bc6c50e2d584?w=400&h=500&fit=crop&auto=format" },
                { tier: "CLASSIC JAR", price: 999, desc: "4–5 pieces", img: "https://images.unsplash.com/photo-1682823544433-aae34df4e3da?w=400&h=500&fit=crop&auto=format" },
                { tier: "LUXE JAR", price: 1799, desc: "6–8 pieces", img: "https://images.unsplash.com/photo-1721807644561-9efcabee5c42?w=400&h=500&fit=crop&auto=format" },
              ].map((jar) => (
                <button
                  key={jar.tier}
                  onClick={() => navigate("mystery-jars")}
                  className="group relative overflow-hidden"
                  style={{ aspectRatio: "3/4", backgroundColor: "#3a3330" }}
                >
                  <img
                    src={jar.img}
                    alt={jar.tier}
                    className="w-full h-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(38,34,30,0.9) 40%, transparent 75%)" }} />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-[9px] tracking-[0.2em] mb-0.5" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>{jar.tier}</p>
                    <p className="text-sm font-semibold" style={{ color: "#F7F1E8", fontFamily: "var(--font-serif)" }}>₹{jar.price}</p>
                    <p className="text-[10px] opacity-50" style={{ color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>{jar.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Anti-Tarnish Feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div
            className="relative overflow-hidden"
            style={{ aspectRatio: "4/5", backgroundColor: "#E9DED0" }}
          >
            <img
              src="https://images.unsplash.com/photo-1694062045776-f48d9b6de57e?w=900&h=1100&fit=crop&auto=format"
              alt="Woman wearing RIMEORA jewellery"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:pl-8">
            <p className="text-xs tracking-[0.3em] mb-4" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>
              ANTI-TARNISH COLLECTION
            </p>
            <h2 className="text-4xl lg:text-5xl leading-[1.1] mb-6"
              style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
              Your Shine,<br /><em>Your Way.</em>
            </h2>
            <p className="text-sm leading-relaxed mb-8 opacity-70 max-w-md"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
              Jewellery designed to become part of your everyday story. Layer it, stack it, wear it daily —
              our anti-tarnish pieces are built to keep their shine through every adventure.
            </p>
            <button
              onClick={() => navigate("anti-tarnish")}
              className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold border transition-all"
              style={{ borderColor: "#26221E", color: "#26221E", fontFamily: "var(--font-sans)", backgroundColor: "transparent" }}
              onMouseEnter={(e) => { (e.target as HTMLButtonElement).style.backgroundColor = "#26221E"; (e.target as HTMLButtonElement).style.color = "#F7F1E8"; }}
              onMouseLeave={(e) => { (e.target as HTMLButtonElement).style.backgroundColor = "transparent"; (e.target as HTMLButtonElement).style.color = "#26221E"; }}
            >
              SHOP ANTI-TARNISH
            </button>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 px-4 sm:px-8" style={{ backgroundColor: "#E9DED0" }}>
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>FRESH DROPS</p>
              <h2 className="text-3xl lg:text-4xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Just In</h2>
            </div>
            <button
              onClick={() => navigate("new-arrivals")}
              className="hidden sm:flex items-center gap-2 text-xs tracking-[0.15em] font-medium hover:opacity-60 transition-opacity"
              style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}
            >
              VIEW ALL
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                <path d="M9 1l4 4-4 4M1 5h12" stroke="#26221E" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {newArrivals.map((p) => (
              <ProductCard
                key={p.id}
                name={p.name}
                price={p.price}
                image={p.image}
                badge={p.badge}
                isNew={p.isNew}
                onAddToCart={addToCart}
                onNavigate={() => navigate("product")}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
