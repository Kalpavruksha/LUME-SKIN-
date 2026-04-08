import React from "react";

const ingredients = [
    {
        name: "Vitamin C",
        subtitle: "15% L-Ascorbic Acid",
        desc: "Our highest-potency brightener. Shown to reduce dark spots and boost collagen production in 4–8 weeks.",
        color: "#c9956c",
        icon: "✦",
    },
    {
        name: "Hyaluronic Acid",
        subtitle: "Tri-Molecular Complex",
        desc: "Three molecular weights targeting every skin layer for 72-hour hydration without clogging pores.",
        color: "#7a9e9e",
        icon: "◈",
    },
    {
        name: "Retinol",
        subtitle: "Encapsulated 0.3%",
        desc: "Slow-release encapsulation delivers retinol gradually overnight — powerful results, zero irritation.",
        color: "#9e7a9e",
        icon: "◆",
    },
    {
        name: "Niacinamide",
        subtitle: "Vitamin B3 5%",
        desc: "The multi-tasker. Minimizes pores, fades hyperpigmentation, regulates oil, and strengthens the barrier.",
        color: "#7a9e7a",
        icon: "●",
    },
];

export default function IngredientStory() {
    return (
        <section id="ingredients" className="section-padding" style={{ background: "var(--color-obsidian)", position: "relative", zIndex: 10 }}>
            <div className="container-lume" style={{ position: "relative" }}>
                <span className="section-number" data-parallax="0.1">03</span>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
                    {/* Left content */}
                    <div>
                        <div data-reveal="up">
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 14 }}>
                                The Science
                            </p>
                            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 300, lineHeight: 1.2, marginBottom: 20 }}>
                                Ingredients That
                                <br />
                                <span className="text-gradient">Actually Work</span>
                            </h2>
                            <div className="divider-gold" />
                            <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.8, color: "rgba(245,240,232,0.7)", marginTop: 20, marginBottom: 40 }}>
                                Every LUMÉ SKIN formula is built around clinically-validated actives at
                                proven concentrations. No fillers. No fragrance. No compromise. Just
                                the most effective skincare your money can buy.
                            </p>
                        </div>

                        <div data-stagger data-stagger-delay="100" style={{ display: "flex", flexDirection: "column" as const, gap: 0 }}>
                            {ingredients.map((ing, i) => (
                                <div
                                    key={i}
                                    style={{
                                        display: "flex",
                                        gap: 20,
                                        padding: "22px 0",
                                        borderBottom: "1px solid var(--color-border)",
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 44,
                                            height: 44,
                                            borderRadius: "50%",
                                            background: `${ing.color}18`,
                                            border: `1px solid ${ing.color}40`,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            color: ing.color,
                                            fontSize: 18,
                                            flexShrink: 0,
                                        }}
                                    >
                                        {ing.icon}
                                    </div>
                                    <div>
                                        <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 4 }}>
                                            <h3 style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 700, color: "var(--color-cream)", letterSpacing: "0.06em" }}>
                                                {ing.name}
                                            </h3>
                                            <span style={{ fontFamily: "var(--font-label)", fontSize: 11, color: ing.color, letterSpacing: "0.08em" }}>
                                                {ing.subtitle}
                                            </span>
                                        </div>
                                        <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--color-muted)", lineHeight: 1.6 }}>
                                            {ing.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right visual */}
                    <div style={{ position: "relative" as const }} data-reveal="left" data-reveal-delay="200">
                        <div
                            data-parallax="0.05"
                            style={{
                                aspectRatio: "4/5",
                                background: "var(--color-obsidian-surface)",
                                border: "1px solid var(--color-border)",
                                overflow: "hidden",
                                position: "relative" as const,
                            }}
                        >
                            <img
                                src="https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=900"
                                alt="Premium skincare ingredients"
                                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                            />
                            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(10,10,10,0.2) 0%, transparent 60%)" }} />
                        </div>

                        {/* Floating stat card */}
                        <div
                            data-parallax="0.15"
                            style={{
                                position: "absolute",
                                bottom: -24,
                                left: -24,
                                background: "var(--color-obsidian-surface)",
                                border: "1px solid var(--color-border)",
                                padding: "20px 24px",
                                minWidth: 200,
                                boxShadow: "var(--shadow-card)",
                            }}
                        >
                            <p style={{ fontFamily: "var(--font-heading)", fontSize: 44, fontWeight: 300, color: "var(--color-rose-gold)", lineHeight: 1 }}>
                                <span data-count="98" data-count-duration="2500" data-count-suffix="%">0</span>
                            </p>
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", marginTop: 6, letterSpacing: "0.08em", lineHeight: 1.5 }}>
                                OF USERS SEE VISIBLE
                                <br />RESULTS IN 30 DAYS
                            </p>
                        </div>

                        {/* Top accent */}
                        <div
                            data-parallax="-0.08"
                            style={{
                                position: "absolute",
                                top: -24,
                                right: -24,
                                background: "var(--color-rose-gold)",
                                color: "var(--color-obsidian)",
                                padding: "16px 20px",
                                boxShadow: "var(--shadow-card)",
                            }}
                        >
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" as const }}>
                                Derm
                                <br />Tested
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
