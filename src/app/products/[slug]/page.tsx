"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { use } from "react";

function Stars({ rating, count }: { rating: number; count: number }) {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div className="stars" style={{ fontSize: 16 }}>{"★".repeat(Math.round(rating))}</div>
            <span style={{ fontFamily: "var(--font-label)", fontSize: 13, color: "var(--color-muted)" }}>
                {rating} ({count.toLocaleString()} reviews)
            </span>
        </div>
    );
}

export default function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const product = getProductBySlug(slug);
    if (!product) notFound();

    const { addToCart } = useCart();
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedVariant, setSelectedVariant] = useState<string | undefined>(
        product.variants?.[0]?.options[0]
    );
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);

    const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
    const discount = Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100);

    const handleAddToCart = () => {
        addToCart(product, qty, selectedVariant);
        setAdded(true);
        setTimeout(() => setAdded(false), 2200);
    };

    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            {/* Breadcrumb */}
            <div style={{ borderBottom: "1px solid var(--color-border)", padding: "14px 0" }}>
                <div className="container-lume" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: product.name }].map((crumb, i, arr) => (
                        <React.Fragment key={i}>
                            {crumb.href ? (
                                <Link href={crumb.href} style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", textDecoration: "none", letterSpacing: "0.08em" }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-rose-gold)")}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                                >{crumb.label}</Link>
                            ) : (
                                <span style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-cream)", letterSpacing: "0.08em" }}>{crumb.label}</span>
                            )}
                            {i < arr.length - 1 && <span style={{ color: "var(--color-muted)", fontSize: 11 }}>/</span>}
                        </React.Fragment>
                    ))}
                </div>
            </div>

            {/* Main product layout */}
            <div className="container-lume" style={{ padding: "60px 24px" }}>
                <div id="product-detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "start" }}>
                    {/* Image Gallery */}
                    <div>
                        {/* Main image */}
                        <div style={{ position: "relative" as const, paddingBottom: "120%", overflow: "hidden", background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)", marginBottom: 12 }}>
                            <Image
                                src={product.images[selectedImage]}
                                alt={product.name}
                                fill
                                style={{ objectFit: "cover" }}
                                priority
                                sizes="600px"
                            />
                            {product.badge && (
                                <span className={`badge ${product.badge === "New" ? "badge-new" : "badge-gold"}`} style={{ position: "absolute", top: 20, left: 20 }}>
                                    {product.badge}
                                </span>
                            )}
                        </div>
                        {/* Thumbnails */}
                        <div style={{ display: "flex", gap: 10 }}>
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    id={`product-image-${i}`}
                                    onClick={() => setSelectedImage(i)}
                                    style={{
                                        width: 80, height: 80, padding: 0, border: `2px solid ${selectedImage === i ? "var(--color-rose-gold)" : "var(--color-border)"}`,
                                        cursor: "pointer", overflow: "hidden", flexShrink: 0, background: "var(--color-obsidian-surface)",
                                        transition: "border-color 0.2s",
                                    }}
                                    aria-label={`View image ${i + 1}`}
                                >
                                    <Image src={img} alt="" width={80} height={80} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div style={{ position: "sticky" as const, top: 24 }}>
                        {/* Category / sku */}
                        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-rose-gold)" }}>{product.category}</span>
                            <span style={{ color: "var(--color-border)" }}>·</span>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", letterSpacing: "0.1em" }}>SKU: {product.sku}</span>
                        </div>

                        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(28px, 3vw, 44px)", fontWeight: 300, lineHeight: 1.2, marginBottom: 16 }}>{product.name}</h1>

                        <Stars rating={product.rating} count={product.reviews} />

                        {/* Price */}
                        <div style={{ display: "flex", alignItems: "baseline", gap: 12, margin: "20px 0" }}>
                            <span className="price-current" style={{ fontSize: 28 }}>${product.price}</span>
                            <span className="price-compare" style={{ fontSize: 18 }}>${product.comparePrice}</span>
                            <span className="badge badge-outline" style={{ fontSize: 11 }}>Save {discount}%</span>
                        </div>

                        {/* Short desc */}
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.75, color: "rgba(245,240,232,0.75)", marginBottom: 28 }}>{product.shortDescription}</p>

                        {/* Variants */}
                        {product.variants?.map((variant) => (
                            <div key={variant.name} style={{ marginBottom: 20 }}>
                                <p style={{ fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 10, color: "var(--color-cream)" }}>
                                    {variant.name}: <span style={{ color: "var(--color-rose-gold)" }}>{selectedVariant}</span>
                                </p>
                                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
                                    {variant.options.map((opt) => (
                                        <button
                                            key={opt}
                                            id={`variant-${opt.toLowerCase().replace(/\s/g, "-")}`}
                                            onClick={() => setSelectedVariant(opt)}
                                            style={{
                                                padding: "8px 18px",
                                                border: `1px solid ${selectedVariant === opt ? "var(--color-rose-gold)" : "var(--color-border)"}`,
                                                background: selectedVariant === opt ? "rgba(201,149,108,0.1)" : "transparent",
                                                color: selectedVariant === opt ? "var(--color-rose-gold)" : "var(--color-muted)",
                                                fontFamily: "var(--font-label)",
                                                fontSize: 12,
                                                cursor: "pointer",
                                                transition: "all 0.2s",
                                                letterSpacing: "0.08em",
                                            }}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}

                        {/* Qty + ATC */}
                        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                            <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--color-border)" }}>
                                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: 44, height: 50, background: "none", border: "none", cursor: "pointer", color: "var(--color-cream)", fontSize: 18 }} aria-label="Decrease quantity">−</button>
                                <span style={{ padding: "0 16px", fontFamily: "var(--font-label)", fontSize: 15, minWidth: 24, textAlign: "center" }}>{qty}</span>
                                <button onClick={() => setQty(qty + 1)} style={{ width: 44, height: 50, background: "none", border: "none", cursor: "pointer", color: "var(--color-cream)", fontSize: 18 }} aria-label="Increase quantity">+</button>
                            </div>
                            <button
                                id="add-to-cart-main"
                                onClick={handleAddToCart}
                                className="btn-primary"
                                style={{ flex: 1, fontSize: 13, transition: "all 0.3s" }}
                            >
                                {added ? "✓ Added to Bag!" : "Add to Bag"}
                            </button>
                        </div>

                        <button id="buy-now" className="btn-secondary" style={{ width: "100%", justifyContent: "center" }}>
                            Buy Now
                        </button>

                        {/* Trust mini-bar */}
                        <div style={{ display: "flex", flexDirection: "column" as const, gap: 12, marginTop: 28, padding: "20px 0", borderTop: "1px solid var(--color-border)" }}>
                            {["✦ Free shipping over $65", "✦ 30-day hassle-free returns", "✦ Dermatologist tested", "✦ Cruelty free & vegan"].map((item) => (
                                <p key={item} style={{ fontFamily: "var(--font-label)", fontSize: 12, color: "var(--color-muted)", letterSpacing: "0.06em" }}>{item}</p>
                            ))}
                        </div>

                        {/* Benefits */}
                        <div style={{ marginTop: 8 }}>
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-cream)", marginBottom: 12 }}>Key Benefits</p>
                            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 8 }}>
                                {product.benefits.map((b) => (
                                    <span key={b} style={{ background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)", padding: "6px 14px", fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.06em", color: "var(--color-muted)" }}>
                                        {b}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Key ingredients */}
                        <div style={{ marginTop: 24 }}>
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-cream)", marginBottom: 12 }}>Key Ingredients</p>
                            <div style={{ display: "flex", flexWrap: "wrap" as const, gap: 8 }}>
                                {product.ingredients.map((ing) => (
                                    <span key={ing} style={{ background: "rgba(201,149,108,0.08)", border: "1px solid rgba(201,149,108,0.2)", padding: "6px 14px", fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-rose-gold)", letterSpacing: "0.06em" }}>
                                        {ing}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Full description */}
                <div style={{ marginTop: 80, paddingTop: 60, borderTop: "1px solid var(--color-border)" }}>
                    <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300, marginBottom: 20 }}>The Full Story</h2>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.85, color: "rgba(245,240,232,0.75)", maxWidth: 720 }}>{product.description}</p>
                </div>

                {/* Related products */}
                {related.length > 0 && (
                    <div style={{ marginTop: 80 }}>
                        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300, marginBottom: 40 }}>You May Also Like</h2>
                        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(related.length, 4)}, 1fr)`, gap: 16 }}>
                            {related.map((p) => (
                                <Link key={p.id} href={`/products/${p.slug}`} style={{ textDecoration: "none" }}>
                                    <div style={{ background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)", overflow: "hidden", transition: "all 0.3s ease" }} className="product-card">
                                        <div style={{ position: "relative" as const, paddingBottom: "100%", overflow: "hidden" }}>
                                            <Image src={p.images[0]} alt={p.name} fill style={{ objectFit: "cover" }} sizes="300px" />
                                        </div>
                                        <div style={{ padding: "16px" }}>
                                            <p style={{ fontFamily: "var(--font-label)", fontSize: 13, fontWeight: 600, color: "var(--color-cream)", marginBottom: 6 }}>{p.name}</p>
                                            <p style={{ fontFamily: "var(--font-label)", fontSize: 15, color: "var(--color-rose-gold)", fontWeight: 600 }}>${p.price}</p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Sticky Add-to-Cart (mobile) */}
            <div className="sticky-atc mobile-only-sticky">
                <div>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 12, fontWeight: 600, color: "var(--color-cream)", letterSpacing: "0.04em" }}>{product.name}</p>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 16, color: "var(--color-rose-gold)", fontWeight: 600 }}>${product.price}</p>
                </div>
                <button onClick={handleAddToCart} className="btn-primary" style={{ flex: 1, fontSize: 12, maxWidth: 200 }}>
                    {added ? "✓ Added!" : "Add to Bag"}
                </button>
            </div>

            <style>{`
        .product-card:hover { border-color: rgba(201,149,108,0.3); box-shadow: var(--shadow-card); transform: translateY(-4px); }
        @media(min-width:769px){ .mobile-only-sticky { display: none !important; } }
        @media(max-width:768px){
          #product-detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </div>
    );
}
