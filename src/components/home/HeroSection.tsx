"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

const ParticleField = dynamic(() => import("@/components/ParticleField"), { ssr: false });

function SplitText({ text, style, delay = 0 }: {
    text: string;
    style?: React.CSSProperties;
    delay?: number;
}) {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(t);
    }, []);

    return (
        <span style={{ display: "block", overflow: "hidden", ...(style || {}) }}>
            {text.split("").map((ch, i) => (
                <span
                    key={i}
                    style={{
                        display: "inline-block",
                        transform: visible ? "translateY(0)" : "translateY(110%)",
                        opacity: visible ? 1 : 0,
                        transition: `transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay + i * 30}ms, opacity 0.6s ease ${delay + i * 30}ms`,
                    }}
                >
                    {ch === " " ? "\u00A0" : ch}
                </span>
            ))}
        </span>
    );
}

const stats = [
    { num: "28K+", label: "Customers" },
    { num: "4.9★", label: "Rating" },
    { num: "98%", label: "See Results" },
    { num: "30d", label: "Guarantee" },
];

export default function HeroSection() {
    const [countdown, setCountdown] = useState({ h: 5, m: 59, s: 47 });

    useEffect(() => {
        const id = setInterval(() => {
            setCountdown(prev => {
                let { h, m, s } = prev;
                if (--s < 0) { s = 59; if (--m < 0) { m = 59; if (--h < 0) h = 23; } }
                return { h, m, s };
            });
        }, 1000);
        return () => clearInterval(id);
    }, []);

    const pad = (n: number) => String(n).padStart(2, "0");

    return (
        <section
            id="hero"
            style={{
                position: "relative",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                overflow: "hidden",
                background: "#030303",
            }}
        >
            {/* Gradient mesh background (like notiv.in / liwacoffee) */}
            <div style={{
                position: "absolute", inset: 0, zIndex: 0,
                background: `
          radial-gradient(ellipse 60% 50% at 10% 50%, rgba(201,149,108,0.12) 0%, transparent 70%),
          radial-gradient(ellipse 40% 40% at 90% 20%, rgba(122,158,158,0.08) 0%, transparent 70%),
          radial-gradient(ellipse 50% 60% at 50% 90%, rgba(201,149,108,0.06) 0%, transparent 70%)
        `,
            }} />

            {/* Background photo */}
            <div style={{
                position: "absolute", inset: 0, zIndex: 0,
                backgroundImage: `url('https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1800')`,
                backgroundSize: "cover", backgroundPosition: "center",
                opacity: 0.12,
            }} />

            {/* Dark gradient overlay */}
            <div style={{
                position: "absolute", inset: 0, zIndex: 0,
                background: "linear-gradient(105deg, rgba(3,3,3,1) 0%, rgba(3,3,3,0.85) 55%, rgba(3,3,3,0.4) 100%)",
            }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "25%", zIndex: 0, background: "linear-gradient(to top, #030303, transparent)" }} />

            {/* Three.js Particles */}
            <div style={{ position: "absolute", inset: 0, zIndex: 1 }}>
                <ParticleField />
            </div>

            {/* Left accent line */}
            <div style={{
                position: "absolute", left: 0, top: "20%", height: "60%", width: 2, zIndex: 2,
                background: "linear-gradient(to bottom, transparent, var(--color-rose-gold) 40%, var(--color-rose-gold) 60%, transparent)",
            }} />

            {/* ===== TWO-COLUMN GRID layout ===== */}
            <div
                className="container-lume"
                style={{
                    position: "relative", zIndex: 3,
                    paddingTop: 100, paddingBottom: 100,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 60,
                    alignItems: "center",
                }}
            >
                {/* LEFT: Text content */}
                <div>
                    {/* Flash sale badge */}
                    <div style={{
                        display: "inline-flex", alignItems: "center", gap: 10,
                        background: "rgba(201,149,108,0.1)", border: "1px solid rgba(201,149,108,0.3)",
                        padding: "8px 18px", marginBottom: 32,
                        animation: "fadeIn 0.6s ease 0.2s both",
                    }}>
                        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", boxShadow: "0 0 10px #4ade80", flexShrink: 0 }} />
                        <span style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.15em", color: "var(--color-rose-gold)", textTransform: "uppercase" as const }}>
                            Flash Sale · Ends In:
                        </span>
                        <span style={{ fontFamily: "var(--font-label)", fontSize: 13, fontWeight: 700, color: "var(--color-cream)", letterSpacing: "0.1em" }}>
                            {pad(countdown.h)}:{pad(countdown.m)}:{pad(countdown.s)}
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "clamp(48px, 6vw, 88px)",
                        fontWeight: 300, lineHeight: 1.0,
                        letterSpacing: "-0.02em",
                        color: "var(--color-cream)",
                        marginBottom: 28,
                    }}>
                        <SplitText text="Skin Science," delay={80} />
                        <SplitText
                            text="Simplified."
                            delay={180}
                            style={{
                                background: "linear-gradient(135deg, #f5f0e8 0%, #c9956c 45%, #e8c9a8 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        />
                    </h1>

                    {/* Subtext */}
                    <p style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "clamp(15px, 1.6vw, 17px)",
                        lineHeight: 1.85,
                        color: "rgba(245,240,232,0.6)",
                        maxWidth: 440,
                        marginBottom: 44,
                        animation: "fadeIn 0.8s ease 0.5s both",
                    }}>
                        Clinically-proven formulas. Clean ingredients. Visible results in as little as{" "}
                        <em style={{ color: "var(--color-rose-gold)", fontStyle: "normal", fontWeight: 500 }}>7 days</em>.
                        Because your skin deserves more than promises.
                    </p>

                    {/* CTAs */}
                    <div style={{ display: "flex", gap: 14, flexWrap: "wrap" as const, marginBottom: 56, animation: "fadeIn 0.8s ease 0.7s both" }}>
                        <Link href="/products" id="hero-shop-cta">
                            <button className="btn-primary" style={{ fontSize: 12, padding: "16px 40px", letterSpacing: "0.15em" }}>
                                Shop All Products →
                            </button>
                        </Link>
                        <Link href="/collections/best-sellers" id="hero-bestsellers-cta">
                            <button className="btn-secondary" style={{ fontSize: 12 }}>
                                View Best Sellers
                            </button>
                        </Link>
                    </div>

                    {/* Stats */}
                    <div style={{
                        display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
                        border: "1px solid rgba(245,240,232,0.08)",
                        maxWidth: 460,
                        animation: "fadeIn 0.8s ease 0.9s both",
                    }}>
                        {stats.map((s, i) => (
                            <div key={i} style={{ padding: "16px 12px", textAlign: "center", borderRight: i < 3 ? "1px solid rgba(245,240,232,0.08)" : "none" }}>
                                <p style={{ fontFamily: "var(--font-heading)", fontSize: 22, fontWeight: 300, color: "var(--color-rose-gold)", lineHeight: 1 }}>{s.num}</p>
                                <p style={{ fontFamily: "var(--font-label)", fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: "var(--color-muted)", marginTop: 5 }}>{s.label}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT: Product visual with video */}
                <div style={{ position: "relative" as const }}>
                    {/* Main product card */}
                    <div style={{
                        position: "relative" as const,
                        aspectRatio: "3/4",
                        overflow: "hidden",
                        border: "1px solid rgba(201,149,108,0.2)",
                        animation: "fadeIn 1s ease 0.3s both",
                    }}>
                        {/* Background video playing skincare application */}
                        <video
                            autoPlay muted loop playsInline
                            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                            poster="https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=800"
                        >
                            <source src="https://videos.pexels.com/video-files/3765143/3765143-hd_1280_720_25fps.mp4" type="video/mp4" />
                        </video>
                        {/* Dark overlay */}
                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(3,3,3,0.75) 0%, transparent 50%)" }} />
                        {/* Scan lines */}
                        <div style={{
                            position: "absolute", inset: 0,
                            background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.04) 2px, rgba(0,0,0,0.04) 4px)",
                            pointerEvents: "none",
                        }} />
                        {/* Price tag */}
                        <div style={{ position: "absolute", bottom: 24, left: 24, right: 24 }}>
                            <div style={{ background: "rgba(3,3,3,0.85)", backdropFilter: "blur(16px)", border: "1px solid rgba(201,149,108,0.3)", padding: "16px 20px" }}>
                                <p style={{ fontFamily: "var(--font-label)", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "var(--color-rose-gold)", marginBottom: 4 }}>✦ Bestseller · #1 Rated</p>
                                <p style={{ fontFamily: "var(--font-heading)", fontSize: 20, fontWeight: 400, color: "var(--color-cream)" }}>Vitamin C Serum</p>
                                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
                                    <span style={{ fontFamily: "var(--font-label)", fontSize: 17, fontWeight: 600, color: "var(--color-rose-gold)" }}>
                                        $68 <span style={{ color: "var(--color-muted)", fontSize: 12, textDecoration: "line-through", fontWeight: 400 }}>$89</span>
                                    </span>
                                    <Link href="/products/vitamin-c-brightening-serum">
                                        <button id="hero-product-cta" className="btn-primary" style={{ padding: "8px 18px", fontSize: 10 }}>Shop Now</button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating "Derm Tested" badge */}
                    <div style={{
                        position: "absolute", top: -16, right: -16,
                        background: "var(--color-rose-gold)", color: "var(--color-obsidian)",
                        padding: "14px 16px", textAlign: "center",
                        animation: "float 3s ease-in-out infinite",
                        boxShadow: "0 8px 30px rgba(201,149,108,0.3)",
                    }}>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 9, fontWeight: 800, letterSpacing: "0.15em", lineHeight: 1.6 }}>DERM<br />TESTED</p>
                    </div>

                    {/* Floating review card */}
                    <div style={{
                        position: "absolute", bottom: -20, left: -20,
                        background: "rgba(10,10,10,0.9)", backdropFilter: "blur(20px)",
                        border: "1px solid rgba(245,240,232,0.1)",
                        padding: "16px 20px", minWidth: 200,
                        animation: "float 4s ease-in-out 1s infinite",
                    }}>
                        <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                            <div style={{ display: "flex", gap: 2 }}>
                                {"★★★★★".split("").map((s, i) => <span key={i} style={{ color: "#f59e0b", fontSize: 12 }}>{s}</span>)}
                            </div>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 10, color: "var(--color-muted)" }}>2,847 reviews</span>
                        </div>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "rgba(245,240,232,0.7)", lineHeight: 1.5, fontStyle: "italic" }}>
                            &ldquo;My skin transformed in 3 weeks!&rdquo;
                        </p>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 10, color: "var(--color-rose-gold)", marginTop: 6 }}>— Sarah M. ✓ Verified</p>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div style={{
                position: "absolute", bottom: 32, left: "50%",
                transform: "translateX(-50%)",
                display: "flex", flexDirection: "column" as const, alignItems: "center", gap: 8,
                zIndex: 4, animation: "float 2.5s ease-in-out infinite",
            }}>
                <span style={{ fontFamily: "var(--font-label)", fontSize: 9, letterSpacing: "0.3em", textTransform: "uppercase" as const, color: "rgba(245,240,232,0.25)" }}>Scroll</span>
                <div style={{ width: 1, height: 44, background: "linear-gradient(to bottom, rgba(201,149,108,0.5), transparent)" }} />
            </div>

            <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @media(max-width: 900px) {
          #hero > div.container-lume { grid-template-columns: 1fr !important; }
          #hero > div.container-lume > div:last-child { display: none !important; }
        }
      `}</style>
        </section>
    );
}
