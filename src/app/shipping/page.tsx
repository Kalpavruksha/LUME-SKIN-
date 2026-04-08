import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Shipping & Returns",
    description: "Free shipping over $65. 30-day hassle-free returns. Learn more about LUMÉ SKIN shipping and return policies.",
};

export default function ShippingPage() {
    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            <div style={{ background: "var(--color-obsidian-light)", borderBottom: "1px solid var(--color-border)", padding: "56px 0 40px" }}>
                <div className="container-lume">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 12 }}>Policies</p>
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}>Shipping & Returns</h1>
                </div>
            </div>

            <div className="container-lume" style={{ padding: "80px 24px", maxWidth: 900 }}>
                {/* Shipping */}
                <section style={{ marginBottom: 80 }}>
                    <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300, marginBottom: 28 }}>Shipping Policy</h2>
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
                            <thead>
                                <tr>
                                    {["Method", "Delivery Time", "Cost"].map((h) => (
                                        <th key={h} style={{ background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)", padding: "16px 20px", fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--color-rose-gold)", textAlign: "left" as const }}>
                                            {h}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {[
                                    ["Standard Shipping", "3–7 Business Days", "Free over $65 / $5.99"],
                                    ["Express Shipping", "1–3 Business Days", "$12.99"],
                                    ["Overnight Shipping", "Next Business Day", "$24.99"],
                                    ["International", "7–14 Business Days", "From $14.99"],
                                ].map((row, i) => (
                                    <tr key={i}>
                                        {row.map((cell, j) => (
                                            <td key={j} style={{ border: "1px solid var(--color-border)", padding: "14px 20px", fontFamily: "var(--font-body)", fontSize: 14, color: j === 0 ? "var(--color-cream)" : "var(--color-muted)" }}>
                                                {cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div style={{ marginTop: 32, display: "flex", flexDirection: "column" as const, gap: 12 }}>
                        {[
                            "Orders placed before 2 PM EST on business days are processed the same day.",
                            "You will receive a tracking number by email once your order ships.",
                            "LUMÉ SKIN ships from our fulfillment center in New York, NY.",
                            "We are not responsible for customs duties or taxes on international orders.",
                        ].map((note, i) => (
                            <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", display: "flex", gap: 10 }}>
                                <span style={{ color: "var(--color-rose-gold)", flexShrink: 0 }}>✦</span> {note}
                            </p>
                        ))}
                    </div>
                </section>

                {/* Returns */}
                <section>
                    <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300, marginBottom: 28 }}>Return Policy</h2>
                    <div style={{ background: "var(--color-obsidian-surface)", border: "1px solid rgba(201,149,108,0.3)", padding: "28px 32px", marginBottom: 32 }}>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 13, fontWeight: 700, color: "var(--color-rose-gold)", letterSpacing: "0.1em", marginBottom: 8 }}>30-DAY SKIN SATISFACTION GUARANTEE</p>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "rgba(245,240,232,0.8)", lineHeight: 1.7 }}>
                            We stand behind every product we make. If, for any reason, your skin doesn&apos;t love it, we&apos;ll make it right — with a full refund, an exchange, or personalized guidance from our skincare team.
                        </p>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" as const, gap: 16 }}>
                        {[
                            { step: "01", title: "Contact Us", desc: "Email returns@lumeskin.com with your order number and reason for return." },
                            { step: "02", title: "Receive Label", desc: "We&apos;ll send a prepaid return shipping label within 24 hours." },
                            { step: "03", title: "Ship It Back", desc: "Drop off your return package at any carrier location using the provided label." },
                            { step: "04", title: "Get Refunded", desc: "Once received, your refund will be processed in 3–5 business days." },
                        ].map((step, i) => (
                            <div key={i} style={{ display: "flex", gap: 24, alignItems: "flex-start", padding: "20px 0", borderTop: "1px solid var(--color-border)" }}>
                                <span style={{ fontFamily: "var(--font-heading)", fontSize: 40, fontWeight: 300, color: "var(--color-rose-gold)", lineHeight: 1, minWidth: 56 }}>{step.step}</span>
                                <div>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 13, fontWeight: 700, color: "var(--color-cream)", marginBottom: 6, letterSpacing: "0.05em" }}>{step.title}</p>
                                    <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", lineHeight: 1.6 }} dangerouslySetInnerHTML={{ __html: step.desc }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
