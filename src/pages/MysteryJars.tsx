import { useEffect, useState } from "react";
import ProductCard, { type Product } from "@/components/ProductCard";
import { apiUrl, mediaUrl, publicAssetUrl } from "@/lib/api";

type Page = string;

interface MysteryJarsProps {
  navigate: (page: Page) => void;
  addToCart: (product?: any) => void;
  toggleWishlist?: (product: Product) => Promise<boolean>;
  wishlistIds?: number[];
}

interface MysteryJar {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  isNew: boolean;
  stock: number;
}

export default function MysteryJars({
  navigate,
  addToCart,
  toggleWishlist,
  wishlistIds = [],
}: MysteryJarsProps) {
  const [jars, setJars] = useState<MysteryJar[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [catalogPreview, setCatalogPreview] = useState(false);

  useEffect(() => {
    const fetchMysteryJars = async () => {
      try {
        const response = await fetch(apiUrl("/api/products/"));
        if (!response.ok) {
          throw new Error(`Product API returned ${response.status}`);
        }

        const products = await response.json();
        setJars(
          products
            .filter((product: { category?: string; name?: string }) =>
              [product.category, product.name].some((value) => {
                const normalized = (value ?? "")
                  .toLowerCase()
                  .replace(/[^a-z]/g, "");
                return normalized.includes("mystery") && normalized.includes("jar");
              }),
            )
            .map((product: Record<string, unknown>) => ({
              id: Number(product.id),
              name: String(product.name ?? ""),
              price: Number(product.price),
              originalPrice:
                product.original_price != null
                  ? Number(product.original_price)
                  : undefined,
              image: product.image ? mediaUrl(String(product.image)) : "",
              badge: product.badge ? String(product.badge) : "",
              isNew: Boolean(product.is_new),
              stock: Number(product.stock ?? 0),
            })),
        );
      } catch (fetchError) {
        console.error("Mystery Jar products could not be loaded:", fetchError);
        setJars([
          { id: -1, name: "Mini Mystery Jar", price: 499, image: publicAssetUrl("/products/mystery-jar.png"), isNew: false, stock: 0 },
          { id: -2, name: "Classic Mystery Jar", price: 999, image: publicAssetUrl("/products/mystery-jar.png"), isNew: false, stock: 0 },
          { id: -3, name: "Luxe Mystery Jar", price: 1799, image: publicAssetUrl("/products/mystery-jar.png"), isNew: false, stock: 0 },
        ]);
        setCatalogPreview(true);
      } finally {
        setLoading(false);
      }
    };

    void fetchMysteryJars();
  }, []);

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

      {/* Mystery Jar products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        <div className="text-center mb-12">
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
            Choose Your Jar
          </h2>
        </div>

        {loading ? (
          <p className="text-center text-sm opacity-60">Loading Mystery Jars...</p>
        ) : error ? (
          <p role="alert" className="text-center text-sm text-red-700">
            {error}
          </p>
        ) : jars.length ? (
          <>
            {catalogPreview && (
              <p
                role="status"
                className="mb-8 py-3 text-center text-xs"
                style={{ backgroundColor: "#F7F1E8", color: "#26221E" }}
              >
                Preview only. Shopping will be available when the store API is online.
              </p>
            )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {jars.map((jar) => (
              <ProductCard
                key={jar.id}
                {...jar}
                onAddToCart={addToCart}
                onNavigate={() => navigate(`product-${jar.id}`)}
                toggleWishlist={toggleWishlist}
                isWishlisted={wishlistIds.includes(jar.id)}
                previewOnly={catalogPreview}
              />
            ))}
          </div>
          </>
        ) : (
          <p className="text-center text-sm opacity-60">
            No Mystery Jars are available right now.
          </p>
        )}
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
                desc: "Choose the Giant or Little Version based on how much sparkle you want.",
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