"use client";
import React, { useState } from "react";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) setSubmitted(true);
    };

    return (
        <section
            id="newsletter"
            style={{
                background: "var(--color-obsidian)",
                position: "relative",
                overflow: "hidden",
                padding: "100px 0",
            }}
        >
            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 600,
                    background: "radial-gradient(circle, rgba(201,149,108,0.08) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />

            <div className="container-lume" style={{ position: "relative", textAlign: "center" }}>
                <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 16 }}>
                    Join The Community
                </p>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(36px, 5vw, 64px)", fontWeight: 300, lineHeight: 1.15, marginBottom: 16 }}>
                    Skin secrets. Delivered
                    <br />
                    <span className="text-gradient">to your inbox.</span>
                </h2>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--color-muted)", maxWidth: 480, margin: "0 auto 48px" }}>
                    Join 28,000+ subscribers for early access, exclusive offers, expert tips, and 10% off your first order.
                </p>

                {submitted ? (
                    <div
                        style={{
                            background: "var(--color-obsidian-surface)",
                            border: "1px solid rgba(201,149,108,0.4)",
                            padding: "32px 48px",
                            display: "inline-block",
                            animation: "fadeIn 0.4s ease",
                        }}
                    >
                        <p style={{ fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 300, marginBottom: 8 }}>
                            Welcome to LUMÉ ✦
                        </p>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)" }}>
                            Check your inbox for your 10% discount code.
                        </p>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        style={{ display: "flex", gap: 0, maxWidth: 480, margin: "0 auto" }}
                    >
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email address"
                            className="input-lume"
                            style={{ borderRight: "none", fontSize: 15 }}
                            required
                            aria-label="Email address for newsletter"
                            id="newsletter-email"
                        />
                        <button
                            type="submit"
                            id="newsletter-submit"
                            className="btn-primary"
                            style={{ whiteSpace: "nowrap" as const, flexShrink: 0, padding: "14px 28px" }}
                        >
                            Get 10% Off
                        </button>
                    </form>
                )}

                <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", marginTop: 16, letterSpacing: "0.05em" }}>
                    No spam. Unsubscribe anytime. We respect your privacy.
                </p>

                {/* Bottom certification strip */}
                <div style={{ display: "flex", justifyContent: "center", gap: 36, marginTop: 64, flexWrap: "wrap" as const }}>
                    {["🐰 Cruelty Free", "🌿 Vegan Formula", "🔬 Clinically Proven", "♻️ Sustainable"].map((label) => (
                        <p key={label} style={{ fontFamily: "var(--font-label)", fontSize: 12, color: "var(--color-muted)", letterSpacing: "0.1em" }}>
                            {label}
                        </p>
                    ))}
                </div>
            </div>
        </section>
    );
}
