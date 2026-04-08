"use client";
import React from "react";

const items = [
    "✦ Free Shipping Over $65",
    "✦ 28,000+ Happy Customers",
    "✦ Clinically Proven Formulas",
    "✦ Cruelty Free & Vegan",
    "✦ 30-Day Skin Guarantee",
    "✦ Clean Ingredients Only",
    "✦ Derm Tested & Approved",
    "✦ 4.9★ Average Rating",
];

export default function Marquee() {
    const doubled = [...items, ...items]; // duplicate for seamless loop

    return (
        <div
            style={{
                background: "var(--color-rose-gold)",
                color: "var(--color-obsidian)",
                overflow: "hidden",
                padding: "12px 0",
                borderTop: "1px solid rgba(0,0,0,0.1)",
                borderBottom: "1px solid rgba(0,0,0,0.1)",
            }}
        >
            <div className="marquee-track">
                {doubled.map((item, i) => (
                    <span
                        key={i}
                        style={{
                            fontFamily: "var(--font-label)",
                            fontSize: 11,
                            fontWeight: 700,
                            letterSpacing: "0.15em",
                            textTransform: "uppercase" as const,
                            padding: "0 32px",
                            whiteSpace: "nowrap",
                            flexShrink: 0,
                        }}
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}
