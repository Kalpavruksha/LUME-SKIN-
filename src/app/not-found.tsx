"use client";
import React from "react";
import Link from "next/link";



export default function NotFound() {
    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", gap: 0 }}>
            <div style={{ position: "relative" as const }}>
                <p style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(120px, 20vw, 200px)", fontWeight: 300, color: "var(--color-obsidian-surface)", lineHeight: 1, userSelect: "none" as const }}>
                    404
                </p>
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 12 }}>
                        Page Not Found
                    </p>
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 300, marginBottom: 24, whiteSpace: "nowrap" as const }}>
                        This page has moved on.
                    </h1>
                    <Link href="/">
                        <button id="404-home-btn" className="btn-primary">Return Home</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
