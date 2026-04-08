"use client";
import React from "react";
import Link from "next/link";
import { products } from "@/lib/products";
import VideoProductCard from "@/components/VideoProductCard";
import MagneticButton from "@/components/MagneticButton";

const bestSellers = products
    .filter((p) => p.tags.includes("bestseller") || p.rating >= 4.8)
    .slice(0, 4);

export default function BestSellers() {
    return (
        <section id="best-sellers" className="section-padding" style={{ background: "var(--color-obsidian-light)", position: "relative", zIndex: 10 }}>
            <div className="container-lume" style={{ position: "relative" }}>
                <span className="section-number" data-parallax="0.12" style={{ right: -64, left: "auto" }}>02</span>
                <div
                    style={{
                        display: "flex",
                        alignItems: "flex-end",
                        justifyContent: "space-between",
                        marginBottom: 56,
                        flexWrap: "wrap" as const,
                        gap: 20,
                    }}
                >
                    <div data-reveal>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase" as const, color: "var(--color-rose-gold)", marginBottom: 12 }}>
                            Most Loved
                        </p>
                        <h2
                            style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "clamp(32px, 4vw, 56px)",
                                fontWeight: 300,
                                letterSpacing: "-0.01em",
                            }}
                        >
                            Best Sellers
                        </h2>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", marginTop: 10 }}>
                            Hover to preview each product in action
                        </p>
                    </div>
                    <div data-reveal="right">
                        <Link href="/collections/best-sellers">
                            <MagneticButton className="btn-ghost">
                                View All →
                            </MagneticButton>
                        </Link>
                    </div>
                </div>

                <div
                    data-stagger
                    data-stagger-delay="100"
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: 16,
                    }}
                >
                    {bestSellers.map((p, i) => (
                        <div key={p.id} data-parallax={i % 2 === 0 ? "0.04" : "-0.02"}>
                            <VideoProductCard product={p} index={i} />
                        </div>
                    ))}
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #best-sellers .container-lume > div:last-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          #best-sellers .container-lume > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
