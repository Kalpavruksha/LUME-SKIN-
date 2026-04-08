import React from "react";

const trustItems = [
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        label: "Clinically Tested",
        desc: "Every formula passes clinical validation",
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
        ),
        label: "Cruelty Free",
        desc: "Leaping Bunny certified, always",
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
        ),
        label: "Clean Ingredients",
        desc: "1,400+ harmful chemicals excluded",
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4l3 3" />
            </svg>
        ),
        label: "Fast Delivery",
        desc: "Ships in 1–3 business days",
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
        ),
        label: "30-Day Returns",
        desc: "Not happy? Full refund, no questions",
    },
];

export default function TrustBar() {
    return (
        <div className="trust-bar" style={{ background: "var(--color-obsidian-light)" }}>
            <div className="container-lume">
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(5, 1fr)",
                        gap: 8,
                        overflowX: "auto",
                    }}
                >
                    {trustItems.map((item, i) => (
                        <div
                            key={i}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 14,
                                padding: "12px 8px",
                                minWidth: 180,
                            }}
                        >
                            <div style={{ color: "var(--color-rose-gold)", flexShrink: 0 }}>{item.icon}</div>
                            <div>
                                <p
                                    style={{
                                        fontFamily: "var(--font-label)",
                                        fontSize: 12,
                                        fontWeight: 700,
                                        letterSpacing: "0.06em",
                                        color: "var(--color-cream)",
                                        marginBottom: 2,
                                    }}
                                >
                                    {item.label}
                                </p>
                                <p
                                    style={{
                                        fontFamily: "var(--font-body)",
                                        fontSize: 11,
                                        color: "var(--color-muted)",
                                        lineHeight: 1.4,
                                    }}
                                >
                                    {item.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
