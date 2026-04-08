"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getCollectionBySlug, getProductsByIds } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";
import { use } from "react";
import { notFound } from "next/navigation";

function ProductCard({ product }: { product: Product }) {
    const { addToCart } = useCart();
    const [adding, setAdding] = useState(false);
    const discount = Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100);

    const handleAdd = () => {
        addToCart(product);
        setAdding(true);
        setTimeout(() => setAdding(false), 1800);
    };

    return (
        <div className="product-card" style={{ background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)", transition: "all 0.35s ease", overflow: "hidden" }}>
            <Link href={`/products/${product.slug}`} style={{ textDecoration: "none" }}>
                <div style={{ position: "relative" as const, paddingBottom: "110%", overflow: "hidden", background: "var(--color-obsidian-light)" }}>
                    <Image src={product.images[0]} alt={product.name} fill style={{ objectFit: "cover", transition: "transform 0.6s ease" }} sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw" className="product-img" />
                    <div style={{ position: "absolute", top: 14, left: 14, display: "flex", flexDirection: "column" as const, gap: 6, zIndex: 2 }}>
                        {product.badge && <span className={`badge ${product.badge === "New" ? "badge-new" : "badge-gold"}`}>{product.badge}</span>}
                        {discount > 0 && <span className="badge badge-outline">−{discount}%</span>}
                    </div>
                    <div className="product-hover-overlay">
                        <span style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.15em", color: "var(--color-cream)" }}>VIEW PRODUCT</span>
                    </div>
                </div>
            </Link>
            <div style={{ padding: "20px 18px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                    <div className="stars" style={{ fontSize: 13 }}>{"★".repeat(Math.round(product.rating))}</div>
                    <span style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)" }}>({product.reviews.toLocaleString()})</span>
                </div>
                <Link href={`/products/${product.slug}`} style={{ textDecoration: "none" }}>
                    <h3 style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 600, color: "var(--color-cream)", marginBottom: 6, lineHeight: 1.4 }}>{product.name}</h3>
                </Link>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--color-muted)", marginBottom: 14, lineHeight: 1.5 }} className="line-clamp-2">{product.shortDescription}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                        <span className="price-current" style={{ fontSize: 17 }}>${product.price}</span>
                        <span className="price-compare">${product.comparePrice}</span>
                    </div>
                    <button id={`add-to-cart-col-${product.id}`} onClick={handleAdd} className="btn-primary" style={{ padding: "10px 18px", fontSize: 11, minWidth: 72 }}>
                        {adding ? "✓" : "Add"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = use(params);
    const collection = getCollectionBySlug(slug);
    if (!collection) notFound();
    const collectionProducts = getProductsByIds(collection.productIds);

    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            <div style={{ background: "var(--color-obsidian-light)", borderBottom: "1px solid var(--color-border)", padding: "56px 0 40px" }}>
                <div className="container-lume">
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                        <Link href="/products" style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", textDecoration: "none", letterSpacing: "0.08em" }}
                            onMouseEnter={e => (e.currentTarget.style.color = "var(--color-rose-gold)")}
                            onMouseLeave={e => (e.currentTarget.style.color = "var(--color-muted)")}
                        >All Products</Link>
                        <span style={{ color: "var(--color-muted)" }}>/</span>
                        <span style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-cream)", letterSpacing: "0.08em" }}>{collection.name}</span>
                    </div>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 12 }}>Collection</p>
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}>{collection.name}</h1>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--color-muted)", marginTop: 12, maxWidth: 560 }}>{collection.description}</p>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", marginTop: 12, letterSpacing: "0.08em" }}>{collectionProducts.length} products</p>
                </div>
            </div>

            <div className="container-lume" style={{ padding: "48px 24px" }}>
                <div id="collection-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                    {collectionProducts.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>
                {collectionProducts.length === 0 && (
                    <div style={{ textAlign: "center", padding: "80px 0", color: "var(--color-muted)" }}>
                        <p style={{ fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 300 }}>No products in this collection</p>
                    </div>
                )}
            </div>

            <style>{`
                .product-card:hover { border-color: rgba(201,149,108,0.3); box-shadow: var(--shadow-card); transform: translateY(-4px); }
                .product-card:hover .product-img { transform: scale(1.05); }
                .product-hover-overlay {
                    position: absolute; inset: 0; background: rgba(3,3,3,0.55);
                    display: flex; align-items: center; justify-content: center;
                    opacity: 0; transition: opacity 0.3s ease; z-index: 1;
                }
                .product-card:hover .product-hover-overlay { opacity: 1; }
                @media(max-width: 900px) { #collection-grid { grid-template-columns: repeat(2,1fr) !important; } }
                @media(max-width: 480px) { #collection-grid { grid-template-columns: 1fr !important; } }
            `}</style>
        </div>
    );
}
