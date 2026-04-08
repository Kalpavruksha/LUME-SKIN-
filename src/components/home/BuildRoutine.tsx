"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/products";
import { useCart } from "@/context/CartContext";

const routineSteps = [
    { step: "01", label: "Cleanse", productId: "4" },
    { step: "02", label: "Treat", productId: "1" },
    { step: "03", label: "Moisturise", productId: "2" },
    { step: "04", label: "Protect", productId: "5" },
];

export default function BuildRoutine() {
    const [activeStep, setActiveStep] = useState(0);
    const { addToCart } = useCart();
    const activeProduct = products.find((p) => p.id === routineSteps[activeStep].productId)!;

    return (
        <section id="build-routine" className="section-padding" style={{ background: "var(--color-obsidian-light)", position: "relative", zIndex: 9 }}>
            <div className="container-lume" style={{ position: "relative" }}>
                <span className="section-number" data-parallax="0.08" style={{ right: -64, left: "auto" }}>06</span>
                
                <div style={{ textAlign: "center", marginBottom: 60 }} data-reveal="up">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 14 }}>
                        Personalize
                    </p>
                    <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 300 }}>
                        Build Your Routine
                    </h2>
                    <div className="divider-gold" style={{ margin: "18px auto 0" }} />
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--color-muted)", marginTop: 16, maxWidth: 480, margin: "16px auto 0" }}>
                        A great skincare routine doesn&apos;t need to be complicated. Four steps. Maximum results.
                    </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
                    {/* Step selector */}
                    <div data-stagger data-stagger-delay="100">
                        {routineSteps.map((rs, i) => {
                            const product = products.find((p) => p.id === rs.productId)!;
                            const isActive = activeStep === i;
                            return (
                                <button
                                    key={i}
                                    id={`routine-step-${i}`}
                                    onClick={() => setActiveStep(i)}
                                    style={{
                                        width: "100%",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 20,
                                        padding: "24px 20px",
                                        background: isActive ? "var(--color-obsidian-surface)" : "transparent",
                                        border: `1px solid ${isActive ? "rgba(201,149,108,0.4)" : "var(--color-border)"}`,
                                        borderLeft: `3px solid ${isActive ? "var(--color-rose-gold)" : "transparent"}`,
                                        marginBottom: 8,
                                        cursor: "pointer",
                                        transition: "all 0.25s ease",
                                        textAlign: "left" as const,
                                        transform: isActive ? "translateX(8px)" : "none",
                                    }}
                                >
                                    <span style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 300, color: isActive ? "var(--color-rose-gold)" : "var(--color-muted)", minWidth: 40 }}>
                                        {rs.step}
                                    </span>
                                    <div style={{ flex: 1 }}>
                                        <p style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase" as const, color: "var(--color-muted)", marginBottom: 4 }}>
                                            Step {rs.step} · {rs.label}
                                        </p>
                                        <p style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 600, color: isActive ? "var(--color-cream)" : "rgba(245,240,232,0.6)", letterSpacing: "0.03em" }}>
                                            {product.name}
                                        </p>
                                    </div>
                                    <span style={{ color: "var(--color-rose-gold)", fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 600 }}>
                                        ${product.price}
                                    </span>
                                </button>
                            );
                        })}

                        <button
                            id="add-routine-to-cart"
                            onClick={() => routineSteps.forEach((rs) => {
                                const p = products.find((x) => x.id === rs.productId)!;
                                addToCart(p);
                            })}
                            className="btn-primary"
                            style={{ width: "100%", justifyContent: "center", marginTop: 16, padding: "16px" }}
                        >
                            Add Full Routine To Bag
                        </button>
                    </div>

                    {/* Active product card */}
                    <div data-reveal="scale" data-reveal-delay="200">
                        {activeProduct && (
                            <div key={activeProduct.id} style={{ animation: "fadeIn 0.3s ease", position: "relative" }}>
                                <div data-parallax="0.06" style={{ position: "relative" as const, aspectRatio: "4/5", overflow: "hidden", background: "var(--color-obsidian-surface)", marginBottom: 24 }}>
                                    <Image
                                        src={activeProduct.images[0]}
                                        alt={activeProduct.name}
                                        fill
                                        style={{ objectFit: "cover" }}
                                        sizes="400px"
                                    />
                                    {activeProduct.badge && (
                                        <span className="badge badge-gold" style={{ position: "absolute", top: 16, left: 16 }}>
                                            {activeProduct.badge}
                                        </span>
                                    )}
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                    <div className="stars" style={{ fontSize: 14 }}>{"★".repeat(Math.round(activeProduct.rating))}</div>
                                    <span style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)" }}>({activeProduct.reviews.toLocaleString()})</span>
                                </div>
                                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 300, marginTop: 8, marginBottom: 8 }}>{activeProduct.name}</h3>
                                <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", lineHeight: 1.6, marginBottom: 16 }}>{activeProduct.shortDescription}</p>
                                <Link href={`/products/${activeProduct.slug}`}>
                                    <button className="btn-ghost">View Full Details →</button>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
