import React from "react";

const testimonials = [
    {
        name: "Sophia M.",
        handle: "@sophia.glows",
        avatar: "https://i.pravatar.cc/80?img=47",
        rating: 5,
        text: "The Vitamin C Serum is UNREAL. My hyperpigmentation from years of sun damage faded noticeably in 3 weeks. I've tried everything — this is the one that actually works.",
        product: "Vitamin C Brightening Serum",
        verified: true,
    },
    {
        name: "Priya K.",
        handle: "@priya.skinstory",
        avatar: "https://i.pravatar.cc/80?img=48",
        rating: 5,
        text: "My skin barrier was completely destroyed from over-exfoliating. The Moisture Cream restored it in two weeks. Plump, bouncy, and zero tightness. Absolute holy grail.",
        product: "Hydrating Moisture Cream",
        verified: true,
    },
    {
        name: "Emma R.",
        handle: "@emmabeautylab",
        avatar: "https://i.pravatar.cc/80?img=49",
        rating: 5,
        text: "As a skincare obsessive I was skeptical. But the Retinol Night Cream genuinely doesn't irritate my sensitive skin, and I woke up three mornings later with noticeably smoother skin. Converted.",
        product: "Retinol Renewal Night Cream",
        verified: true,
    },
    {
        name: "Jade T.",
        handle: "@jade.skinhobby",
        avatar: "https://i.pravatar.cc/80?img=50",
        rating: 5,
        text: "The SPF is a game-changer. I wear it under makeup daily and no white cast, no pilling, and my foundation goes on perfectly over it. Finally found my forever sunscreen!",
        product: "Daily SPF 50+ Sunscreen",
        verified: true,
    },
    {
        name: "Anouk B.",
        handle: "@minimal_beauty",
        avatar: "https://i.pravatar.cc/80?img=51",
        rating: 5,
        text: "Even my partner noticed. After 6 weeks of the Vitamin C Serum, he said 'your skin looks different' without me telling him I changed anything. That's the real review.",
        product: "Vitamin C Brightening Serum",
        verified: true,
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="section-padding" style={{ background: "var(--color-obsidian-light)", overflow: "hidden", position: "relative", zIndex: 11 }}>
            <div className="container-lume" style={{ position: "relative" }}>
                <span className="section-number" data-parallax="0.15">05</span>

                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: 60 }} data-reveal="up">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 14 }}>
                        Real Results
                    </p>
                    <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 300 }}>
                        What Our Community Says
                    </h2>
                    <div className="divider-gold" style={{ margin: "18px auto 0" }} />

                    {/* Aggregate rating */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginTop: 24 }}>
                        <div className="stars" style={{ fontSize: 22 }}>★★★★★</div>
                        <span style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300, color: "var(--color-cream)" }}>
                            <span data-count="4.9" data-count-duration="3000">0</span>
                        </span>
                        <span style={{ fontFamily: "var(--font-label)", fontSize: 12, color: "var(--color-muted)", letterSpacing: "0.08em" }}>FROM 12,400+ REVIEWS</span>
                    </div>
                </div>

                {/* Cards */}
                <div data-stagger data-stagger-delay="150" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                    {testimonials.slice(0, 3).map((t, i) => (
                        <div
                            key={i}
                            style={{
                                background: "var(--color-obsidian-surface)",
                                border: "1px solid var(--color-border)",
                                padding: 28,
                                transition: "all 0.3s ease",
                            }}
                            className="review-card"
                        >
                            {/* Stars */}
                            <div className="stars" style={{ fontSize: 14, marginBottom: 16 }}>
                                {"★".repeat(t.rating)}
                            </div>

                            {/* Text */}
                            <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.75, color: "rgba(245,240,232,0.85)", marginBottom: 24, fontStyle: "italic" }}>
                                &ldquo;{t.text}&rdquo;
                            </p>

                            {/* Product tag */}
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 16, opacity: 0.8 }}>
                                Verified Purchase · {t.product}
                            </p>

                            {/* Author */}
                            <div style={{ display: "flex", alignItems: "center", gap: 12, borderTop: "1px solid var(--color-border)", paddingTop: 16 }}>
                                <img
                                    src={t.avatar}
                                    alt={t.name}
                                    style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid var(--color-border)" }}
                                />
                                <div>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 13, fontWeight: 600, color: "var(--color-cream)" }}>{t.name}</p>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)" }}>{t.handle}</p>
                                </div>
                                {t.verified && (
                                    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 4, color: "#4a7c5e" }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                                            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.08em" }}>VERIFIED</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Second row (2 cards centered) */}
                <div data-stagger data-stagger-delay="200" style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20, marginTop: 20, maxWidth: 800, margin: "20px auto 0" }}>
                    {testimonials.slice(3).map((t, i) => (
                        <div
                            key={i}
                            style={{
                                background: "var(--color-obsidian-surface)",
                                border: "1px solid var(--color-border)",
                                padding: 28,
                            }}
                            className="review-card"
                        >
                            <div className="stars" style={{ fontSize: 14, marginBottom: 14 }}>{"★".repeat(t.rating)}</div>
                            <p style={{ fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.75, color: "rgba(245,240,232,0.85)", marginBottom: 18, fontStyle: "italic" }}>
                                &ldquo;{t.text}&rdquo;
                            </p>
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 14, opacity: 0.8 }}>
                                {t.product}
                            </p>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <img src={t.avatar} alt={t.name} style={{ width: 36, height: 36, borderRadius: "50%", border: "2px solid var(--color-border)" }} />
                                <div>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 12, fontWeight: 600, color: "var(--color-cream)" }}>{t.name}</p>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 10, color: "var(--color-muted)" }}>{t.handle}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        .review-card:hover {
          border-color: rgba(201,149,108,0.3);
          transform: translateY(-5px);
          box-shadow: var(--shadow-card);
        }
      `}</style>
        </section>
    );
}
