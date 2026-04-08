"use client";
import React from "react";
import Link from "next/link";

// All image IDs verified to be skincare/beauty photos on Pexels
const results = [
    {
        // Photo 3762871 — serum bottle / skincare product close-up
        after: "https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=800",
        stats: "92%",
        statLabel: "saw brighter skin",
        timeframe: "in 4 weeks",
        product: "Vitamin C Serum",
        link: "/products/vitamin-c-brightening-serum",
        color: "#c9956c",
    },
    {
        // Photo 3685530 — woman applying skincare product
        after: "https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800",
        stats: "88%",
        statLabel: "saw fewer fine lines",
        timeframe: "in 8 weeks",
        product: "Retinol Night Cream",
        link: "/products/retinol-renewal-night-cream",
        color: "#d4b896",
    },
    {
        // Photo 4465124 — skincare moisturizer jar with clean skin
        after: "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800",
        stats: "96%",
        statLabel: "felt immediate hydration",
        timeframe: "in 1 week",
        product: "Hyaluronic Cream",
        link: "/products/hydrating-hyaluronic-moisture-cream",
        color: "#f5f0e8",
    },
];

export default function RealResults() {
    return (
        <section id="real-results" className="section-padding" style={{ background: "var(--color-obsidian-surface)", position: "relative", zIndex: 12 }}>
            <div className="container-lume" style={{ position: "relative" }}>
                <span className="section-number" data-parallax="0.08" style={{ right: -64, left: "auto" }}>04</span>
                
                <div style={{ textAlign: "center", marginBottom: 64 }} data-reveal="up">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase" as const, color: "var(--color-rose-gold)", marginBottom: 14 }}>
                        Visual Proof
                    </p>
                    <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300, letterSpacing: "-0.01em" }}>
                        Real People, Real Results
                    </h2>
                    <div className="divider-gold" style={{ margin: "20px auto 0" }} />
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--color-muted)", marginTop: 24, maxWidth: 600, marginInline: "auto" }}>
                        We don&apos;t just make claims. We run strict third-party clinical trials to guarantee efficacy.
                    </p>
                </div>

                <div id="results-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
                    {results.map((res, i) => (
                        <Link
                            key={i}
                            href={res.link}
                            style={{ textDecoration: "none" }}
                            data-reveal="up"
                            data-reveal-delay={String(i * 150)}
                        >
                            <div className="result-card">
                                {/* Result image */}
                                <div style={{ position: "relative", aspectRatio: "1/1", overflow: "hidden" }}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={res.after}
                                        alt={res.statLabel}
                                        style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
                                        className="result-img"
                                    />
                                    {/* Dark gradient overlay */}
                                    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(3,3,3,0.55) 0%, transparent 60%)" }} />
                                    {/* Product badge */}
                                    <div style={{ position: "absolute", top: 16, right: 16, background: "rgba(10,10,10,0.85)", backdropFilter: "blur(10px)", border: "1px solid rgba(201,149,108,0.3)", padding: "6px 14px" }}>
                                        <span style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.12em", color: "var(--color-rose-gold)", textTransform: "uppercase" as const }}>{res.product}</span>
                                    </div>
                                </div>

                                {/* Stats */}
                                <div style={{ padding: "28px 24px", background: "var(--color-obsidian)" }}>
                                    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 8 }}>
                                        <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 48, fontWeight: 300, color: "var(--color-rose-gold)", lineHeight: 1 }}>
                                            <span data-count={res.stats.replace("%", "")} data-count-duration="2000" data-count-suffix="%">0%</span>
                                        </h3>
                                        <span style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.15em", color: "var(--color-muted)", textTransform: "uppercase" as const }}>
                                            {res.timeframe}
                                        </span>
                                    </div>
                                    <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--color-cream)", fontWeight: 500, marginBottom: 20 }}>
                                        {res.statLabel}
                                    </p>
                                    <span style={{ fontFamily: "var(--font-label)", fontSize: 12, letterSpacing: "0.06em", color: "var(--color-rose-gold)", display: "flex", alignItems: "center", gap: 6 }}>
                                        Shop Routine <span style={{ fontSize: 14 }}>→</span>
                                    </span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            <style>{`
                .result-card {
                    background: var(--color-obsidian);
                    border: 1px solid var(--color-border);
                    overflow: hidden;
                    transition: transform 0.4s ease, border-color 0.3s ease, box-shadow 0.4s ease;
                    cursor: pointer;
                }
                .result-card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(201,149,108,0.35);
                    box-shadow: 0 24px 60px rgba(0,0,0,0.5);
                }
                .result-card:hover .result-img {
                    transform: scale(1.05);
                }
                @media (max-width: 900px) {
                    #results-grid { grid-template-columns: 1fr !important; }
                }
                @media (min-width: 601px) and (max-width: 900px) {
                    #results-grid { grid-template-columns: repeat(2,1fr) !important; }
                }
            `}</style>
        </section>
    );
}
