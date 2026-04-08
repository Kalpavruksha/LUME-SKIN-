"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";

// Skincare-specific Pexels videos (royalty-free, no API key needed)
// Each one shows cream application, serum drops, or skincare textures
const productVideos: Record<string, string> = {
    "1": "https://videos.pexels.com/video-files/3765143/3765143-hd_1280_720_25fps.mp4",  // woman applying face cream
    "2": "https://videos.pexels.com/video-files/3764981/3764981-hd_1280_720_25fps.mp4",  // moisturizer cream texture
    "3": "https://videos.pexels.com/video-files/4612177/4612177-hd_1280_720_30fps.mp4",  // skincare serum dropper
    "4": "https://videos.pexels.com/video-files/3764979/3764979-hd_1280_720_25fps.mp4",  // cleanser foam
    "5": "https://videos.pexels.com/video-files/7689759/7689759-hd_1280_720_25fps.mp4",  // sunscreen application
    "6": "https://videos.pexels.com/video-files/6724368/6724368-hd_1280_720_25fps.mp4",  // eye cream application
    "7": "https://videos.pexels.com/video-files/5765830/5765830-hd_1280_720_25fps.mp4",  // exfoliant/face scrub
    "8": "https://videos.pexels.com/video-files/3764671/3764671-hd_1280_720_25fps.mp4",  // face mist spray
};

interface VideoProductCardProps {
    product: Product;
    index?: number;
}

export default function VideoProductCard({ product, index = 0 }: VideoProductCardProps) {
    const { addToCart } = useCart();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const [videoLoaded, setVideoLoaded] = useState(false);
    const [added, setAdded] = useState(false);

    const discount = Math.round(
        ((product.comparePrice - product.price) / product.comparePrice) * 100
    );

    const handleMouseEnter = () => {
        setIsHovered(true);
        const vid = videoRef.current;
        if (vid) {
            vid.currentTime = 0;
            vid.play().catch(() => { });
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        const vid = videoRef.current;
        if (vid) {
            vid.pause();
        }
    };

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div
            data-reveal
            data-reveal-delay={String(index * 100)}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                background: "var(--color-obsidian-surface)",
                border: "1px solid var(--color-border)",
                transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                transform: isHovered ? "translateY(-8px)" : "translateY(0)",
                boxShadow: isHovered
                    ? "0 24px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,149,108,0.2)"
                    : "none",
            }}
        >
            {/* Media area */}
            <Link href={`/products/${product.slug}`} style={{ textDecoration: "none", display: "block" }}>
                <div
                    style={{
                        position: "relative",
                        paddingBottom: "115%",
                        overflow: "hidden",
                        background: "var(--color-obsidian-light)",
                    }}
                >
                    {/* Static image */}
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        style={{
                            objectFit: "cover",
                            transition: "opacity 0.5s ease, transform 0.6s ease",
                            opacity: isHovered && videoLoaded ? 0 : 1,
                            transform: isHovered ? "scale(1.04)" : "scale(1)",
                        }}
                        sizes="(max-width: 768px) 50vw, 25vw"
                    />

                    {/* Video overlay */}
                    {productVideos[product.id] && (
                        <video
                            ref={videoRef}
                            src={productVideos[product.id]}
                            muted
                            loop
                            playsInline
                            preload="none"
                            onCanPlay={() => setVideoLoaded(true)}
                            style={{
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                                opacity: isHovered && videoLoaded ? 1 : 0,
                                transition: "opacity 0.5s ease",
                            }}
                        />
                    )}

                    {/* Hover overlay gradient */}
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: "linear-gradient(to top, rgba(3,3,3,0.8) 0%, transparent 50%)",
                            opacity: isHovered ? 1 : 0,
                            transition: "opacity 0.4s ease",
                            zIndex: 2,
                        }}
                    />

                    {/* Quick add on hover */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: 16,
                            left: 16,
                            right: 16,
                            zIndex: 3,
                            transform: isHovered ? "translateY(0)" : "translateY(12px)",
                            opacity: isHovered ? 1 : 0,
                            transition: "all 0.35s cubic-bezier(0.16,1,0.3,1)",
                        }}
                    >
                        <button
                            id={`quick-add-${product.id}`}
                            onClick={handleAddToCart}
                            style={{
                                width: "100%",
                                padding: "11px 0",
                                background: added ? "rgba(74,124,94,0.9)" : "rgba(201,149,108,0.92)",
                                backdropFilter: "blur(8px)",
                                border: "none",
                                color: "#0a0a0a",
                                fontFamily: "var(--font-label)",
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: "0.15em",
                                textTransform: "uppercase" as const,
                                cursor: "pointer",
                                transition: "background 0.3s ease",
                            }}
                        >
                            {added ? "✓ Added to Bag" : "Quick Add"}
                        </button>
                    </div>

                    {/* Badges */}
                    <div
                        style={{
                            position: "absolute",
                            top: 14,
                            left: 14,
                            display: "flex",
                            flexDirection: "column" as const,
                            gap: 6,
                            zIndex: 4,
                        }}
                    >
                        {product.badge && (
                            <span
                                className={`badge ${product.badge === "New" ? "badge-new" : "badge-gold"}`}
                            >
                                {product.badge}
                            </span>
                        )}
                        {discount > 0 && (
                            <span className="badge badge-outline">−{discount}%</span>
                        )}
                    </div>

                    {/* Video indicator */}
                    {productVideos[product.id] && !isHovered && (
                        <div
                            style={{
                                position: "absolute",
                                top: 14,
                                right: 14,
                                background: "rgba(0,0,0,0.6)",
                                backdropFilter: "blur(4px)",
                                border: "1px solid rgba(255,255,255,0.15)",
                                padding: "4px 8px",
                                display: "flex",
                                alignItems: "center",
                                gap: 4,
                                zIndex: 4,
                            }}
                        >
                            <svg width="8" height="9" viewBox="0 0 8 9" fill="var(--color-rose-gold)">
                                <polygon points="0,0 8,4.5 0,9" />
                            </svg>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 9, color: "rgba(255,255,255,0.7)", letterSpacing: "0.1em" }}>VIDEO</span>
                        </div>
                    )}
                </div>
            </Link>

            {/* Info */}
            <div style={{ padding: "18px 16px 16px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
                    <div className="stars" style={{ fontSize: 12 }}>
                        {"★".repeat(Math.round(product.rating))}
                    </div>
                    <span style={{ fontFamily: "var(--font-label)", fontSize: 10, color: "var(--color-muted)" }}>
                        ({product.reviews.toLocaleString()})
                    </span>
                </div>

                <Link href={`/products/${product.slug}`} style={{ textDecoration: "none" }}>
                    <h3
                        style={{
                            fontFamily: "var(--font-label)",
                            fontSize: 13,
                            fontWeight: 600,
                            letterSpacing: "0.04em",
                            color: "var(--color-cream)",
                            marginBottom: 5,
                            lineHeight: 1.35,
                            transition: "color 0.2s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-rose-gold)")}
                        onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-cream)")}
                    >
                        {product.name}
                    </h3>
                </Link>

                <p
                    className="line-clamp-2"
                    style={{
                        fontFamily: "var(--font-body)",
                        fontSize: 12,
                        color: "var(--color-muted)",
                        lineHeight: 1.55,
                        marginBottom: 14,
                    }}
                >
                    {product.shortDescription}
                </p>

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
                        <span
                            className="price-current"
                            style={{ fontSize: 16 }}
                        >
                            ${product.price}
                        </span>
                        <span className="price-compare" style={{ fontSize: 13 }}>
                            ${product.comparePrice}
                        </span>
                    </div>
                    <button
                        id={`add-card-${product.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            handleAddToCart(e);
                        }}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            width: 36,
                            height: 36,
                            border: "1px solid var(--color-border)",
                            background: "transparent",
                            cursor: "pointer",
                            color: "var(--color-rose-gold)",
                            transition: "all 0.2s ease",
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = "var(--color-rose-gold)";
                            e.currentTarget.style.color = "var(--color-obsidian)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                            e.currentTarget.style.color = "var(--color-rose-gold)";
                        }}
                        aria-label={`Add ${product.name} to cart`}
                    >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
