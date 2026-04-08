import React from "react";

const pressItems = [
    { name: "Vogue", quote: "&ldquo;The serum that&apos;s changing beauty routines.&rdquo;" },
    { name: "Forbes", quote: "&ldquo;Best clean beauty brand of 2024.&rdquo;" },
    { name: "Allure", quote: "&ldquo;Editor&apos;s Choice: Best Vitamin C Serum.&rdquo;" },
    { name: "Harper&apos;s Bazaar", quote: "&ldquo;A skincare brand that delivers on every promise.&rdquo;" },
    { name: "Byrdie", quote: "&ldquo;Our favorite SPF of the year — no contest.&rdquo;" },
];

export default function PressSection() {
    return (
        <section id="press" style={{ background: "var(--color-obsidian)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)", padding: "60px 0" }}>
            <div className="container-lume">
                <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-muted)", textAlign: "center", marginBottom: 40 }}>
                    As Seen In
                </p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-around", gap: 24, flexWrap: "wrap" as const }}>
                    {pressItems.map((item, i) => (
                        <div key={i} style={{ textAlign: "center", flex: 1, minWidth: 140 }}>
                            <p
                                style={{
                                    fontFamily: "var(--font-heading)",
                                    fontSize: "clamp(22px, 3vw, 32px)",
                                    fontWeight: 300,
                                    letterSpacing: "0.1em",
                                    color: "var(--color-cream)",
                                    opacity: 0.35,
                                    transition: "opacity 0.3s",
                                    cursor: "default",
                                }}
                                className="press-logo"
                            >
                                {item.name}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
        .press-logo:hover { opacity: 0.9 !important; color: var(--color-rose-gold) !important; }
      `}</style>
        </section>
    );
}
