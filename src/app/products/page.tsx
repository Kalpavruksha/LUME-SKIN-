"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { Product } from "@/lib/products";

function Stars({ rating }: { rating: number }) {
    return (
        <div className="stars" style={{ fontSize: 13 }}>
            {"★".repeat(Math.round(rating))}{"☆".repeat(5 - Math.round(rating))}
        </div>
    );
}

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
            <Link href={`/products/${product.slug}`} style={{ textDecoration: "none", display: "block", position: "relative" as const }}>
                <div style={{ position: "relative", paddingBottom: "110%", overflow: "hidden", background: "var(--color-obsidian-light)" }}>
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        style={{ objectFit: "cover", transition: "transform 0.6s ease" }}
                        sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 25vw"
                        className="product-img"
                    />
                    <div style={{ position: "absolute", top: 14, left: 14, display: "flex", flexDirection: "column" as const, gap: 6, zIndex: 2 }}>
                        {product.badge && <span className={`badge ${product.badge === "New" ? "badge-new" : "badge-gold"}`}>{product.badge}</span>}
                        {discount > 0 && <span className="badge badge-outline">−{discount}%</span>}
                    </div>
                    {/* Quick-view hover overlay */}
                    <div className="product-hover-overlay">
                        <span style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.15em", color: "var(--color-cream)" }}>VIEW PRODUCT</span>
                    </div>
                </div>
            </Link>
            <div style={{ padding: "20px 18px 18px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                    <Stars rating={product.rating} />
                    <span style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)" }}>({product.reviews.toLocaleString()})</span>
                </div>
                <Link href={`/products/${product.slug}`} style={{ textDecoration: "none" }}>
                    <h3 style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 600, color: "var(--color-cream)", marginBottom: 6, lineHeight: 1.4 }}>{product.name}</h3>
                </Link>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--color-muted)", marginBottom: 14, lineHeight: 1.5 }} className="line-clamp-2">{product.shortDescription}</p>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                        <span className="price-current" style={{ fontSize: 17 }}>${product.price}</span>
                        <span className="price-compare">${product.comparePrice}</span>
                    </div>
                    <button
                        id={`add-to-cart-${product.id}`}
                        onClick={handleAdd}
                        className="btn-primary"
                        style={{ padding: "10px 18px", fontSize: 11, minWidth: 72, transition: "all 0.25s" }}
                    >
                        {adding ? "✓" : "Add"}
                    </button>
                </div>
            </div>
        </div>
    );
}

const categories = ["All", "Serums & Treatments", "Moisturizers", "Cleansers", "Daily Essentials", "Eye Care"];

export default function ProductsPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [sortBy, setSortBy] = useState("featured");

    const filtered = products.filter((p) => activeCategory === "All" || p.category === activeCategory);
    const sorted = [...filtered].sort((a, b) => {
        if (sortBy === "price-asc")  return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating")     return b.rating - a.rating;
        return 0;
    });

    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            {/* Page Header */}
            <div style={{ background: "var(--color-obsidian-light)", borderBottom: "1px solid var(--color-border)", padding: "56px 0 40px" }}>
                <div className="container-lume">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 12 }}>Collections</p>
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}>All Products</h1>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--color-muted)", marginTop: 10 }}>{products.length} products</p>
                </div>
            </div>

            <div className="container-lume" style={{ padding: "48px 24px" }}>
                {/* Filter & Sort Row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 40, flexWrap: "wrap" as const, gap: 16 }}>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" as const }}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                id={`filter-${cat.toLowerCase().replace(/[\s&/]+/g, "-")}`}
                                onClick={() => setActiveCategory(cat)}
                                style={{
                                    fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 600,
                                    letterSpacing: "0.1em", textTransform: "uppercase",
                                    padding: "8px 16px",
                                    border: `1px solid ${activeCategory === cat ? "var(--color-rose-gold)" : "var(--color-border)"}`,
                                    background: activeCategory === cat ? "var(--color-rose-gold)" : "transparent",
                                    color: activeCategory === cat ? "var(--color-obsidian)" : "var(--color-muted)",
                                    cursor: "pointer", transition: "all 0.2s",
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                    <select
                        id="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        style={{
                            background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)",
                            color: "var(--color-cream)", fontFamily: "var(--font-label)", fontSize: 12,
                            padding: "8px 16px", cursor: "pointer", letterSpacing: "0.08em",
                        }}
                    >
                        <option value="featured">Sort: Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating">Highest Rated</option>
                    </select>
                </div>

                {/* Product Grid */}
                <div id="products-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
                    {sorted.map((p) => <ProductCard key={p.id} product={p} />)}
                </div>

                {sorted.length === 0 && (
                    <div style={{ textAlign: "center", padding: "80px 0", color: "var(--color-muted)" }}>
                        <p style={{ fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 300 }}>No products found</p>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, marginTop: 12 }}>Try a different category</p>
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
                @media(max-width: 900px) {
                    #products-grid { grid-template-columns: repeat(2,1fr) !important; }
                }
                @media(max-width: 480px) {
                    #products-grid { grid-template-columns: 1fr !important; }
                }
            `}</style>
        </div>
    );
}
