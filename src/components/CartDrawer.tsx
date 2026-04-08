"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartDrawer() {
    const { items, isOpen, closeCart, removeFromCart, updateQuantity, subtotal, totalItems } = useCart();
    const freeShippingThreshold = 65;
    const remaining = Math.max(0, freeShippingThreshold - subtotal);

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div className="cart-overlay" onClick={closeCart} />
            )}

            {/* Sidebar */}
            <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
                {/* Header */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "24px 24px 20px", borderBottom: "1px solid var(--color-border)" }}>
                    <div>
                        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 22, fontWeight: 400, letterSpacing: "0.05em" }}>
                            Your Bag
                        </h2>
                        {totalItems > 0 && (
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", marginTop: 2, letterSpacing: "0.08em" }}>
                                {totalItems} ITEM{totalItems !== 1 ? "S" : ""}
                            </p>
                        )}
                    </div>
                    <button onClick={closeCart} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-cream)", opacity: 0.7 }} aria-label="Close cart">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {/* Free Shipping Progress */}
                {subtotal > 0 && (
                    <div style={{ padding: "14px 24px", background: "rgba(201,149,108,0.08)", borderBottom: "1px solid var(--color-border)" }}>
                        {remaining > 0 ? (
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-rose-gold)", letterSpacing: "0.08em", marginBottom: 8 }}>
                                ADD ${remaining.toFixed(2)} MORE FOR FREE SHIPPING
                            </p>
                        ) : (
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "#4a7c5e", letterSpacing: "0.08em", marginBottom: 8 }}>
                                ✓ YOU&apos;VE UNLOCKED FREE SHIPPING!
                            </p>
                        )}
                        <div className="progress-bar">
                            <div className="progress-bar-fill" style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }} />
                        </div>
                    </div>
                )}

                {/* Items */}
                <div style={{ flex: 1, overflowY: "auto", padding: "8px 0" }}>
                    {items.length === 0 ? (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 16, padding: 40 }}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-muted)" strokeWidth="1">
                                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 0 1-8 0" />
                            </svg>
                            <p style={{ fontFamily: "var(--font-heading)", fontSize: 20, fontWeight: 400, color: "var(--color-muted)", textAlign: "center" }}>
                                Your bag is empty
                            </p>
                            <button onClick={closeCart} className="btn-primary" style={{ fontSize: 11 }}>
                                Continue Shopping
                            </button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.product.id} style={{ display: "flex", gap: 16, padding: "20px 24px", borderBottom: "1px solid var(--color-border)" }}>
                                {/* Image */}
                                <div style={{ width: 80, height: 80, flexShrink: 0, overflow: "hidden", background: "var(--color-obsidian-light)" }}>
                                    <Image
                                        src={item.product.images[0]}
                                        alt={item.product.name}
                                        width={80}
                                        height={80}
                                        style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                </div>

                                {/* Info */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 12, fontWeight: 600, letterSpacing: "0.05em", marginBottom: 4, lineHeight: 1.3 }}>
                                        {item.product.name}
                                    </p>
                                    {item.variant && (
                                        <p style={{ fontFamily: "var(--font-label)", fontSize: 10, color: "var(--color-muted)", marginBottom: 6, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                                            {item.variant}
                                        </p>
                                    )}
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 14, color: "var(--color-rose-gold)", fontWeight: 600 }}>
                                        ${item.product.price}
                                    </p>

                                    {/* Quantity */}
                                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
                                        <div style={{ display: "flex", alignItems: "center", border: "1px solid var(--color-border)" }}>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-cream)", width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}
                                                aria-label="Decrease quantity"
                                            >
                                                −
                                            </button>
                                            <span style={{ padding: "0 12px", fontFamily: "var(--font-label)", fontSize: 13, minWidth: 20, textAlign: "center" }}>
                                                {item.quantity}
                                            </span>
                                            <button
                                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-cream)", width: 30, height: 30, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}
                                                aria-label="Increase quantity"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.product.id)}
                                            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-muted)", fontSize: 11, fontFamily: "var(--font-label)", letterSpacing: "0.08em", textTransform: "uppercase" }}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div style={{ padding: 24, borderTop: "1px solid var(--color-border)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-muted)" }}>
                                Subtotal
                            </span>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 18, fontWeight: 600, color: "var(--color-cream)" }}>
                                ${subtotal.toFixed(2)}
                            </span>
                        </div>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--color-muted)", marginBottom: 16, textAlign: "center" }}>
                            Shipping & taxes calculated at checkout
                        </p>
                        <Link href="/checkout" onClick={closeCart}>
                            <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                                Checkout — ${subtotal.toFixed(2)}
                            </button>
                        </Link>
                        <button onClick={closeCart} className="btn-secondary" style={{ width: "100%", justifyContent: "center", marginTop: 10 }}>
                            Continue Shopping
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
