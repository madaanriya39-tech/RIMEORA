import { useState } from "react";
import riyaImage from "../imports/riya.jpeg";
import aboutImage from "../imports/rimeora-about.jpeg";
type Page = string;
interface InfoProps {
  navigate: (page: Page) => void;
  variant: "about" | "jewellery-care" | "contact" | "faq";
}

export default function Info({ navigate, variant }: InfoProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });

  const faqs: Record<string, { q: string; a: string }[]> = {
    Orders: [
      { q: "How do I track my order?", a: "Sign in and open My Account > My Orders to check your order status. Courier tracking links will be available after a delivery partner is connected." },
      { q: "Can I modify or cancel my order?", a: "Orders can be modified or cancelled within 2 hours of placing them. Please contact us immediately at support@rimeora.com." },
    ],
    Payments: [
      { q: "What payment methods do you accept?", a: "Cash on Delivery is currently available. Online payments will be added after a payment provider is connected." },
      { q: "Is my payment information secure?", a: "Online payment is not enabled yet. When it is added, payment details will be handled by the selected payment provider." },
    ],
    Shipping: [
      { q: "How long does delivery take?", a: "Standard delivery takes 3–5 business days. We ship across India." },
      { q: "Do you offer free shipping?", a: "Yes, shipping is free on orders of ₹599 or more." },
    ],
    Returns: [
      { q: "What is your return policy?", a: "We offer 7-day returns on all jewellery. Items must be unused, undamaged, and in original packaging." },
      { q: "How do I initiate a return?", a: "Contact us at support@rimeora.com with your order number and we will guide you through the process." },
    ],
    "Anti-Tarnish": [
      { q: "What does anti-tarnish mean?", a: "Our anti-tarnish jewellery is coated with a special protective layer that prevents oxidation and maintains shine far longer than standard plated jewellery." },
      { q: "How long does the anti-tarnish coating last?", a: "With proper care, our anti-tarnish jewellery can maintain its finish for 12–18 months of regular wear." },
    ],
    "Mystery Jars": [
      { q: "What is a Mystery Jar?", a: "A Mystery Jar is a curated collection of anti-tarnish jewellery pieces in a beautifully packaged jar. You choose the tier; we curate the pieces." },
      { q: "Can I choose specific pieces in a Mystery Jar?", a: "No — the mystery is the experience! However, you can mention any preferences (e.g., no rings) in your order notes and we will do our best." },
    ],
  };

  if (variant === "about") {
    return (
      <div>
        {/* Hero */}
        <div className="relative h-[50vh] flex items-end overflow-hidden" style={{ backgroundColor: "#E9DED0" }}>
          <img
            src={aboutImage}
            alt="RIMEORA brand story"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(38,34,30,0.8), transparent)" }} />
          <div className="relative z-10 px-8 pb-12 max-w-4xl">
            <p className="text-xs tracking-[0.3em] mb-2" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>OUR STORY</p>
            <h1 className="text-5xl lg:text-6xl" style={{ fontFamily: "var(--font-serif)", color: "#F7F1E8" }}>About RIMEORA</h1>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-8 py-20">
          {/* Origin story */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            <div>
              <p className="text-xs tracking-[0.3em] mb-4" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>THE BEGINNING</p>
              <h2 className="text-3xl mb-6" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
                Born from a Simple Idea
              </h2>
              <p className="text-sm leading-relaxed opacity-70 mb-4" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                RIMEORA was created by Riya and Mehak with a simple idea — jewellery should feel personal, effortless and made to stay with you. Not pieces that tarnish after a week, lose their shine in the rain, or sit forgotten in a drawer.
              </p>
              <p className="text-sm leading-relaxed opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                We wanted to design jewellery that becomes part of your everyday story — pieces you reach for without thinking, that move through life with you.
              </p>
            </div>
            <div className="relative overflow-hidden" style={{ backgroundColor: "#E9DED0", aspectRatio: "4/5" }}>
            <img
  src={riyaImage}
  alt="RIMEORA"
  className="w-full h-full object-cover"
/>
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <p className="text-xs tracking-[0.3em] mb-4 text-center" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>WHAT WE STAND FOR</p>
            <h2 className="text-3xl mb-12 text-center" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Our Values</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Anti-Tarnish First", desc: "Every piece is crafted to maintain its shine through everyday life." },
                { title: "Modern Indian", desc: "Contemporary design rooted in a quiet appreciation of Indian beauty." },
                { title: "Accessible Luxury", desc: "Premium quality that doesn't require a premium price tag." },
                { title: "Self-Expression", desc: "Jewellery as a quiet statement of who you are today." },
                { title: "Mystery & Discovery", desc: "The joy of the unexpected — Mystery Jars are our love letter to curiosity." },
                { title: "Everyday Wear", desc: "Designed for real life, not just special occasions." },
              ].map(({ title, desc }) => (
                <div key={title} className="border-l-2 pl-5" style={{ borderColor: "#B59663" }}>
                  <p className="text-sm font-semibold mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{title}</p>
                  <p className="text-sm opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <button
              onClick={() => navigate("shop")}
              className="px-10 py-4 text-xs tracking-[0.2em] font-semibold"
              style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}
            >
              EXPLORE OUR JEWELLERY
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "jewellery-care") {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>CARE GUIDE</p>
          <h1 className="text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Jewellery Care</h1>
          <p className="text-sm opacity-60 mt-3" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
            Keep your RIMEORA pieces looking their best.
          </p>
        </div>

        <div className="space-y-10">
          {[
            {
              title: "How to Store Jewellery",
              icon: "◇",
              tips: [
                "Store each piece separately in its own pouch or compartment",
                "Keep away from humidity — avoid bathroom storage",
                "Use the RIMEORA pouch provided with your order",
                "Store in a cool, dry place away from direct sunlight",
              ],
            },
            {
              title: "How to Clean Jewellery",
              icon: "✦",
              tips: [
                "Gently wipe with a soft, dry microfibre cloth after each wear",
                "For light cleaning, use a cotton pad slightly dampened with water",
                "Avoid chemical jewelry cleaners on anti-tarnish coated pieces",
                "Pat dry completely before storing",
              ],
            },
            {
              title: "Maintaining the Shine",
              icon: "◈",
              tips: [
                "Wear your jewellery regularly — movement helps maintain surface shine",
                "Apply perfume and lotions before putting on jewellery — not after",
                "Remove jewellery before exercising or heavy manual work",
                "Re-polish gently with a lint-free cloth as needed",
              ],
            },
            {
              title: "What to Avoid",
              icon: "✕",
              tips: [
                "Avoid contact with perfumes, hairsprays, and body lotions",
                "Remove before swimming, bathing, or washing hands",
                "Keep away from chlorine, saltwater, and household chemicals",
                "Do not use abrasive cloths, toothpaste, or ultrasonic cleaners",
              ],
            },
          ].map(({ title, icon, tips }) => (
            <div key={title} className="border-t pt-8" style={{ borderColor: "#E9DED0" }}>
              <div className="flex items-center gap-3 mb-5">
                <span className="text-lg" style={{ color: "#B59663" }}>{icon}</span>
                <h2 className="text-xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>{title}</h2>
              </div>
              <ul className="space-y-2">
                {tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-3 text-sm opacity-70"
                    style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                    <span className="mt-1 flex-shrink-0 w-1.5 h-1.5 rounded-full" style={{ backgroundColor: "#B59663" }} />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (variant === "contact") {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-16">
        <button
          type="button"
          onClick={() => navigate("home")}
          className="mb-8 text-xs tracking-[0.15em] font-semibold hover:opacity-70"
          style={{ color: "#5A4A3D", fontFamily: "var(--font-sans)" }}
        >
          ← BACK TO STORE
        </button>
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>REACH OUT</p>
          <h1 className="text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>Contact Us</h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <div className="space-y-4">
              {[
                { field: "name", label: "FULL NAME", type: "text" },
                { field: "email", label: "EMAIL ADDRESS", type: "email" },
                { field: "phone", label: "PHONE NUMBER", type: "tel" },
              ].map(({ field, label, type }) => (
                <div key={field}>
                  <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                    style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{label}</label>
                  <input type={type}
                    value={contactForm[field as keyof typeof contactForm]}
                    onChange={(e) => setContactForm((p) => ({ ...p, [field]: e.target.value }))}
                    className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none"
                    style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }} />
                </div>
              ))}
              <div>
                <label className="block text-[10px] tracking-[0.15em] mb-1.5 opacity-60"
                  style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>MESSAGE</label>
                <textarea
                  rows={5}
                  value={contactForm.message}
                  onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                  className="w-full px-4 py-3 border bg-transparent text-sm focus:outline-none resize-none"
                  style={{ borderColor: "#E9DED0", color: "#26221E", fontFamily: "var(--font-sans)" }}
                />
              </div>
              <button className="w-full py-4 text-xs tracking-[0.2em] font-semibold"
                style={{ backgroundColor: "#26221E", color: "#F7F1E8", fontFamily: "var(--font-sans)" }}>
                SEND MESSAGE
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <p className="text-xs tracking-[0.2em] font-semibold mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>CUSTOMER SUPPORT</p>
              <p className="text-sm opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>rimeorajewels@gmail.com</p>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] font-semibold mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>FOLLOW US</p>
              <a href="#" className="text-sm opacity-70 block mb-1" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>@rimeora.jewellery on Instagram</a>
              <a href="#" className="text-sm opacity-70 block" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>RIMEORA on Pinterest</a>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] font-semibold mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>BUSINESS HOURS</p>
              <p className="text-sm opacity-70" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
                Monday – Saturday<br />10:00 AM – 6:00 PM IST
              </p>
            </div>
            <div className="p-5" style={{ backgroundColor: "#E9DED0" }}>
              <p className="text-xs tracking-[0.15em] font-semibold mb-2" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>AVERAGE RESPONSE TIME</p>
              <p className="text-sm opacity-60" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>Within 24 hours on business days.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // FAQ
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-8 py-16">
      <div className="text-center mb-14">
        <p className="text-xs tracking-[0.3em] mb-3" style={{ color: "#B59663", fontFamily: "var(--font-sans)" }}>HELP CENTRE</p>
        <h1 className="text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-serif)", color: "#26221E" }}>
          Frequently Asked Questions
        </h1>
      </div>

      {Object.entries(faqs).map(([category, questions]) => (
        <div key={category} className="mb-10">
          <p className="text-xs tracking-[0.25em] font-semibold mb-5 pb-3 border-b"
            style={{ color: "#B59663", fontFamily: "var(--font-sans)", borderColor: "#E9DED0" }}>
            {category.toUpperCase()}
          </p>
          {questions.map(({ q, a }) => {
            const key = `${category}-${q}`;
            const open = openFaq === key;
            return (
              <div key={q} className="border-b" style={{ borderColor: "#E9DED0" }}>
                <button
                  onClick={() => setOpenFaq(open ? null : key)}
                  className="w-full text-left py-4 flex items-center justify-between gap-4"
                >
                  <span className="text-sm font-medium" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{q}</span>
                  <span className="text-lg flex-shrink-0 transition-transform" style={{ color: "#B59663", transform: open ? "rotate(45deg)" : "none" }}>+</span>
                </button>
                {open && (
                  <div className="pb-4">
                    <p className="text-sm opacity-60 leading-relaxed" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>{a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ))}

      <div className="text-center mt-12">
        <p className="text-sm opacity-60 mb-3" style={{ color: "#26221E", fontFamily: "var(--font-sans)" }}>
          Still have questions?
        </p>
        <button
          onClick={() => navigate("contact")}
          className="px-8 py-3.5 text-xs tracking-[0.2em] font-semibold border"
          style={{ borderColor: "#26221E", color: "#26221E", fontFamily: "var(--font-sans)" }}
        >
          CONTACT US
        </button>
      </div>
    </div>
  );
}
