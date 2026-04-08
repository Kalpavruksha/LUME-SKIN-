"use client";
import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { collections } from "@/lib/products";

const collectionImages: Record<string, string> = {
    "best-sellers": "https://images.pexels.com/photos/3762871/pexels-photo-3762871.jpeg?auto=compress&cs=tinysrgb&w=900",
    "new-arrivals": "https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=900",
    "serums-treatments": "https://images.pexels.com/photos/3762804/pexels-photo-3762804.jpeg?auto=compress&cs=tinysrgb&w=900",
    "daily-essentials": "https://images.pexels.com/photos/3762881/pexels-photo-3762881.jpeg?auto=compress&cs=tinysrgb&w=900",
    "eye-care": "https://images.pexels.com/photos/3762885/pexels-photo-3762885.jpeg?auto=compress&cs=tinysrgb&w=900",
};

const featured = collections.slice(0, 3);

export default function FeaturedCollections() {
    return (
        <section id="collections" className="section-padding" style={{ background: "var(--color-obsidian)", position: "relative", zIndex: 11 }}>
            <div className="container-lume" style={{ position: "relative" }}>
                <span className="section-number" data-parallax="0.1">01</span>
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: 64 }} data-reveal="up">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase" as const, color: "var(--color-rose-gold)", marginBottom: 14 }}>
                        Explore
                    </p>
                    <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 300, letterSpacing: "-0.01em" }}>
                        Shop by Collection
                    </h2>
                    <div className="divider-gold" style={{ margin: "20px auto 0" }} />
                </div>

                {/* Asymmetric grid */}
                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 10 }}>
                    {featured.map((col, i) => (
                        <Link key={col.id} href={`/collections/${col.slug}`} style={{ textDecoration: "none" }}>
                            <div
                                data-reveal={i === 0 ? undefined : i === 1 ? "scale" : "right"}
                                data-reveal-delay={String(i * 120)}
                                style={{
                                    position: "relative" as const,
                                    height: i === 0 ? 560 : 275,
                                    overflow: "hidden",
                                    background: "var(--color-obsidian-surface)",
                                    cursor: "pointer",
                                }}
                                className="collection-tile"
                            >
                                <Image
                                    src={collectionImages[col.slug] || collectionImages["best-sellers"]}
                                    alt={col.name}
                                    fill
                                    style={{
                                        objectFit: "cover",
                                        transition: "transform 0.8s cubic-bezier(0.16,1,0.3,1)",
                                    }}
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                />

                                {/* Gradient */}
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        background: "linear-gradient(to top, rgba(3,3,3,0.85) 0%, rgba(3,3,3,0.3) 50%, transparent 100%)",
                                    }}
                                />

                                {/* Content */}
                                <div style={{ position: "absolute", bottom: 28, left: 28, right: 12 }}>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "var(--color-rose-gold)", marginBottom: 8 }}>
                                        Collection · {col.productIds.length} Products
                                    </p>
                                    <h3
                                        style={{
                                            fontFamily: "var(--font-heading)",
                                            fontSize: i === 0 ? 36 : 24,
                                            fontWeight: 400,
                                            color: "var(--color-cream)",
                                            marginBottom: 12,
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {col.name}
                                    </h3>
                                    <span className="btn-ghost" style={{ fontSize: 11 }}>Explore →</span>
                                </div>

                                {/* Hover border glow */}
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        border: "1px solid rgba(201,149,108,0)",
                                        transition: "border-color 0.4s ease",
                                        pointerEvents: "none",
                                    }}
                                    className="collection-glow"
                                />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View all */}
                <div style={{ textAlign: "center", marginTop: 44 }} data-reveal>
                    <Link href="/products">
                        <button className="btn-secondary" style={{ padding: "14px 44px" }}>
                            Browse All Products
                        </button>
                    </Link>
                </div>
            </div>

            <style>{`
        .collection-tile:hover img { transform: scale(1.08) !important; }
        .collection-tile:hover .collection-glow { border-color: rgba(201,149,108,0.4) !important; }
        @media (max-width: 768px) {
          #collections .container-lume > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
          .collection-tile { height: 300px !important; }
        }
      `}</style>
        </section>
    );
}
