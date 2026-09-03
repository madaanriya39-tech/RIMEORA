type Page = string;

interface MysteryJarsProps {
  navigate: (page: Page) => void;
  addToCart: (product?: any) => void;
}

export default function MysteryJars({
  navigate,
  addToCart,
}: MysteryJarsProps) {
  return (
    <div>
      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-center justify-center text-center px-4 py-20"
        style={{ backgroundColor: "#26221E" }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1772987273687-4866382c146f?w=1800&h=900&fit=crop&auto=format')",
          }}
        />

        <div className="relative z-10">
          <p
            className="text-xs tracking-[0.4em] mb-5"
            style={{
              color: "#B59663",
              fontFamily: "var(--font-sans)",
            }}
          >
            RIMEORA SIGNATURE
          </p>

          <h1
            className="text-5xl lg:text-7xl leading-[1.05] mb-6"
            style={{
              fontFamily: "var(--font-serif)",
              color: "#F7F1E8",
            }}
          >
            A Little Mystery.
            <br />
            <em>A Lot of Sparkle.</em>
          </h1>

          <p
            className="text-sm max-w-lg mx-auto opacity-60 leading-relaxed"
            style={{
              color: "#F7F1E8",
              fontFamily: "var(--font-sans)",
            }}
          >
            Choose your jar. Discover the surprise. Every Mystery Jar is
            packed with curated anti-tarnish jewellery, beautifully wrapped
            and ready to delight.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section
        className="py-16 px-4"
        style={{ backgroundColor: "#E9DED0" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p
            className="text-xs tracking-[0.3em] mb-3"
            style={{
              color: "#B59663",
              fontFamily: "var(--font-sans)",
            }}
          >
            HOW IT WORKS
          </p>

          <h2
            className="text-3xl mb-12"
            style={{
              fontFamily: "var(--font-serif)",
              color: "#26221E",
            }}
          >
            The Mystery Experience
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "CHOOSE YOUR JAR",
                desc: "Pick from Mini, Classic, or Luxe based on how much sparkle you want.",
              },
              {
                step: "02",
                title: "WE CURATE",
                desc: "Our team handpicks premium anti-tarnish pieces just for you.",
              },
              {
                step: "03",
                title: "DISCOVER & DELIGHT",
                desc: "Open your jar and unbox a curated jewellery surprise.",
              },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <p
                  className="text-5xl mb-4 opacity-20"
                  style={{
                    fontFamily: "var(--font-serif)",
                    color: "#26221E",
                  }}
                >
                  {s.step}
                </p>

                <p
                  className="text-xs tracking-[0.2em] font-semibold mb-2"
                  style={{
                    color: "#26221E",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {s.title}
                </p>

                <p
                  className="text-sm opacity-60 leading-relaxed"
                  style={{
                    color: "#26221E",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        <div className="text-center py-20">
          <p
            className="text-xs tracking-[0.35em] mb-4"
            style={{
              color: "#B59663",
              fontFamily: "var(--font-sans)",
            }}
          >
            MYSTERY JEWELLERY JAR
          </p>

          <h2
            className="text-4xl lg:text-5xl"
            style={{
              fontFamily: "var(--font-serif)",
              color: "#26221E",
            }}
          >
            COMING SOON
          </h2>

          <p
            className="text-sm mt-4 opacity-60"
            style={{
              color: "#26221E",
              fontFamily: "var(--font-sans)",
            }}
          >
            Our Mystery Jewellery Jars are coming soon.
          </p>
        </div>
      </section>

      {/* FAQ teaser */}
      <section
        className="py-12 px-4 text-center border-t"
        style={{ borderColor: "#E9DED0" }}
      >
        <p
          className="text-sm opacity-60 mb-3"
          style={{
            color: "#26221E",
            fontFamily: "var(--font-sans)",
          }}
        >
          Have questions about Mystery Jars?
        </p>

        <button
          onClick={() => navigate("faq")}
          className="text-xs tracking-[0.2em] font-semibold underline underline-offset-4"
          style={{
            color: "#B59663",
            fontFamily: "var(--font-sans)",
          }}
        >
          READ OUR FAQ
        </button>
      </section>
    </div>
  );
}