"use client";
import React from "react";
import Link from "next/link";

const footerLinks = {
    Shop: [
        { label: "All Products", href: "/products" },
        { label: "Best Sellers", href: "/collections/best-sellers" },
        { label: "New Arrivals", href: "/collections/new-arrivals" },
        { label: "Serums & Treatments", href: "/collections/serums-treatments" },
        { label: "Daily Essentials", href: "/collections/daily-essentials" },
    ],
    Company: [
        { label: "About Us", href: "/about" },
        { label: "Contact", href: "/contact" },
        { label: "FAQ", href: "/faq" },
        { label: "Sustainability", href: "/about#sustainability" },
    ],
    Support: [
        { label: "Shipping & Returns", href: "/shipping" },
        { label: "Track Order", href: "/track-order" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
    ],
};

const certBadges = [
    { label: "Cruelty Free", icon: "🐰" },
    { label: "Clean Ingredients", icon: "🌿" },
    { label: "Derm Tested", icon: "⚕️" },
    { label: "Vegan", icon: "✅" },
];

export default function Footer() {
    return (
        <footer style={{ background: "var(--color-obsidian-light)", borderTop: "1px solid var(--color-border)" }}>
            {/* Newsletter */}
            <div style={{ borderBottom: "1px solid var(--color-border)", padding: "56px 0" }}>
                <div className="container-lume" style={{ display: "flex", flexWrap: "wrap" as const, alignItems: "center", justifyContent: "space-between", gap: 32 }}>
                    <div>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 10 }}>
                            Join The Community
                        </p>
                        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300, letterSpacing: "0.05em", lineHeight: 1.2 }}>
                            Get 10% off your first order
                        </h3>
                    </div>
                    <form
                        onSubmit={(e) => e.preventDefault()}
                        style={{ display: "flex", gap: 0, maxWidth: 440, width: "100%" }}
                    >
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="input-lume"
                            style={{ borderRight: "none" }}
                            aria-label="Email for newsletter"
                        />
                        <button type="submit" className="btn-primary" style={{ whiteSpace: "nowrap" as const, flexShrink: 0 }}>
                            Subscribe
                        </button>
                    </form>
                </div>
            </div>

            {/* Main footer */}
            <div className="container-lume" style={{ padding: "60px 24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48 }}>
                    {/* Brand */}
                    <div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 2, marginBottom: 20 }}>
                            <span style={{ fontFamily: "var(--font-heading)", fontSize: 26, fontWeight: 300, letterSpacing: "0.12em", color: "var(--color-cream)" }}>LUM</span>
                            <span style={{ color: "var(--color-rose-gold)", fontSize: 26, fontFamily: "var(--font-heading)", fontWeight: 300 }}>É</span>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 9, fontWeight: 700, letterSpacing: "0.2em", color: "var(--color-muted)", marginLeft: 5, textTransform: "uppercase" as const }}>SKIN</span>
                        </div>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", lineHeight: 1.7, maxWidth: 280 }}>
                            Skin science, simplified. We formulate clean, clinically proven skincare that delivers visible results — without compromise.
                        </p>

                        {/* Certifications */}
                        <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 12, marginTop: 28 }}>
                            {certBadges.map((b) => (
                                <div
                                    key={b.label}
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 6,
                                        border: "1px solid var(--color-border)",
                                        padding: "6px 12px",
                                        fontSize: 11,
                                        fontFamily: "var(--font-label)",
                                        color: "var(--color-muted)",
                                        letterSpacing: "0.05em",
                                    }}
                                >
                                    <span>{b.icon}</span>
                                    <span>{b.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* Social */}
                        <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
                            {["Instagram", "TikTok", "Pinterest"].map((s) => (
                                <a
                                    key={s}
                                    href="#"
                                    style={{
                                        fontFamily: "var(--font-label)",
                                        fontSize: 11,
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase" as const,
                                        color: "var(--color-muted)",
                                        textDecoration: "none",
                                        transition: "color 0.2s",
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-rose-gold)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                                >
                                    {s}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "var(--color-cream)", marginBottom: 20 }}>
                                {category}
                            </p>
                            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column" as const, gap: 12 }}>
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            style={{
                                                fontFamily: "var(--font-body)",
                                                fontSize: 14,
                                                color: "var(--color-muted)",
                                                textDecoration: "none",
                                                transition: "color 0.2s",
                                            }}
                                            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-cream)")}
                                            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom bar */}
                <div style={{ borderTop: "1px solid var(--color-border)", marginTop: 48, paddingTop: 28, display: "flex", flexWrap: "wrap" as const, justifyContent: "space-between", alignItems: "center", gap: 16 }}>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", letterSpacing: "0.08em" }}>
                        © 2025 LUMÉ SKIN. All rights reserved.
                    </p>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", letterSpacing: "0.08em" }}>
                        USD $ · Secure Checkout · SSL Encrypted
                    </p>
                </div>
            </div>
        </footer>
    );
}
