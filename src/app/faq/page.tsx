"use client";
import React, { useState } from "react";

const faqs = [
    {
        category: "Products",
        items: [
            { q: "Are your products suitable for sensitive skin?", a: "Yes. All LUMÉ SKIN products are formulated to be gentle and are dermatologist-tested on sensitive skin. We recommend patch testing any new skincare product before full use." },
            { q: "Are your products fragrance-free?", a: "The majority of our products are fragrance-free. Any product that contains even trace scent-contributing ingredients is clearly labeled." },
            { q: "Can I use the Retinol Night Cream if I'm a beginner?", a: "Absolutely. We offer a Starter (0.1%) strength for retinol beginners. We recommend starting 2–3 times per week and increasing frequency as your skin adjusts." },
            { q: "Can I use the Vitamin C Serum with the Retinol Cream?", a: "Yes — use the Vitamin C Serum in the morning and the Retinol Cream at night. They complement each other beautifully and should not be layered simultaneously." },
        ],
    },
    {
        category: "Shipping & Orders",
        items: [
            { q: "How long does shipping take?", a: "Standard shipping takes 3–7 business days within the US. Express (1–3 days) and overnight options are available at checkout." },
            { q: "Do you offer free shipping?", a: "Yes! We offer free standard shipping on all orders over $65 within the US." },
            { q: "Can I change or cancel my order?", a: "We process orders quickly. If you need to change or cancel, please contact us within 2 hours of placing your order at orders@lumeskin.com." },
            { q: "Do you ship internationally?", a: "Yes, we ship to over 40 countries worldwide. International shipping rates and times vary by destination and are calculated at checkout." },
        ],
    },
    {
        category: "Returns & Refunds",
        items: [
            { q: "What is your return policy?", a: "We offer 30-day returns on all unopened products in original condition. We also offer a Skin Satisfaction Guarantee — if a product doesn't work for your skin, contact us and we'll find a solution." },
            { q: "How do I start a return?", a: "Email returns@lumeskin.com with your order number and reason. We'll send you a prepaid return label within 24 hours." },
            { q: "How long does a refund take?", a: "Once we receive your return, refunds are processed within 3–5 business days and will appear on your original payment method within 5–10 business days." },
        ],
    },
    {
        category: "Ingredients & Safety",
        items: [
            { q: "Are your products vegan?", a: "Yes, all LUMÉ SKIN products are 100% vegan. We use no animal-derived ingredients." },
            { q: "Are your products cruelty free?", a: "Yes. We are Leaping Bunny certified — we never test on animals and require the same standards from our suppliers." },
            { q: "Where are your products manufactured?", a: "Our products are manufactured in certified GMP-compliant facilities in the United States and Germany." },
        ],
    },
];

function FaqItem({ q, a }: { q: string; a: string }) {
    const [open, setOpen] = useState(false);
    return (
        <div style={{ borderBottom: "1px solid var(--color-border)" }}>
            <button
                onClick={() => setOpen(!open)}
                style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 20,
                    padding: "22px 0",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left" as const,
                }}
            >
                <span style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 600, color: "var(--color-cream)", letterSpacing: "0.03em", flex: 1 }}>{q}</span>
                <span style={{ color: "var(--color-rose-gold)", fontSize: 20, flexShrink: 0, transition: "transform 0.2s", transform: open ? "rotate(45deg)" : "rotate(0deg)" }}>+</span>
            </button>
            {open && (
                <div style={{ paddingBottom: 22, animation: "fadeIn 0.2s ease" }}>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.75, color: "rgba(245,240,232,0.7)" }}>{a}</p>
                </div>
            )}
        </div>
    );
}

export default function FaqPage() {
    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            <div style={{ background: "var(--color-obsidian-light)", borderBottom: "1px solid var(--color-border)", padding: "56px 0 40px" }}>
                <div className="container-lume">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 12 }}>Help</p>
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}>Frequently Asked Questions</h1>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--color-muted)", marginTop: 12 }}>Can&apos;t find your answer? <a href="/contact" style={{ color: "var(--color-rose-gold)", textDecoration: "none" }}>Contact us →</a></p>
                </div>
            </div>
            <div className="container-lume" style={{ padding: "80px 24px", maxWidth: 860 }}>
                {faqs.map((section, i) => (
                    <div key={i} style={{ marginBottom: 56 }}>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 4 }}>
                            {section.category}
                        </p>
                        <div>
                            {section.items.map((item, j) => (
                                <FaqItem key={j} q={item.q} a={item.a} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
