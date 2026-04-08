"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useTheme } from "@/context/ThemeContext";
import CartDrawer from "./CartDrawer";

const navLinks = [
    { href: "/products",               label: "Shop All" },
    { href: "/collections/best-sellers", label: "Best Sellers" },
    { href: "/collections/new-arrivals", label: "New Arrivals" },
    { href: "/about",                  label: "About" },
];

// Sun icon
const SunIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
);

// Moon icon
const MoonIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
);

export default function Header() {
    const { totalItems, openCart } = useCart();
    const { isDark, toggleTheme } = useTheme();
    const [scrolled, setScrolled]         = useState(false);
    const [mobileOpen, setMobileOpen]     = useState(false);
    const [searchOpen, setSearchOpen]     = useState(false);
    const [searchQuery, setSearchQuery]   = useState("");
    const searchRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => { document.body.style.overflow = ""; };
    }, [mobileOpen]);

    useEffect(() => {
        if (searchOpen) searchRef.current?.focus();
    }, [searchOpen]);

    const closeMobile = () => setMobileOpen(false);

    return (
        <>
            {/* Announcement Bar */}
            <div className="announcement-bar" style={{ fontSize: 11, letterSpacing: "0.1em" }}>
                <div className="marquee-track" style={{ gap: 64 }}>
                    {[
                        "✦ FREE SHIPPING ON ORDERS OVER $65",
                        "· CLEAN. EFFECTIVE. SCIENCE-BACKED. ·",
                        "✦ LEAPING BUNNY CERTIFIED CRUELTY FREE",
                        "· DERM-TESTED ON ALL SKIN TYPES ·",
                        "✦ 30-DAY SATISFACTION GUARANTEE",
                        "· CLEAN. EFFECTIVE. SCIENCE-BACKED. ·",
                        "✦ FREE SHIPPING ON ORDERS OVER $65",
                        "· DERM-TESTED ON ALL SKIN TYPES ·",
                    ].map((t, i) => <span key={i} style={{ paddingRight: 64, flexShrink: 0 }}>{t}</span>)}
                </div>
            </div>

            {/* Main Header */}
            <header
                id="main-header"
                style={{
                    position: "sticky",
                    top: 0,
                    zIndex: 90,
                    background: scrolled
                        ? "color-mix(in srgb, var(--color-obsidian) 92%, transparent)"
                        : "var(--color-obsidian)",
                    backdropFilter: scrolled ? "blur(20px)" : "none",
                    borderBottom: `1px solid ${scrolled ? "rgba(201,149,108,0.15)" : "var(--color-border)"}`,
                    transition: "all 0.3s ease",
                }}
            >
                <div
                    className="container-lume"
                    style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}
                >
                    {/* Logo */}
                    <Link href="/" style={{ textDecoration: "none", flexShrink: 0 }}>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                            <span style={{ fontFamily: "var(--font-heading)", fontSize: 26, fontWeight: 300, color: "var(--color-cream)", letterSpacing: "-0.01em" }}>
                                LUM<span style={{ color: "var(--color-rose-gold)" }}>É</span>
                            </span>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 9, fontWeight: 700, color: "var(--color-muted)", letterSpacing: "0.22em" }}>SKIN</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden-mobile" style={{ display: "flex", alignItems: "center", gap: 36 }}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{ textDecoration: "none", position: "relative" }}
                                className="nav-link"
                            >
                                <span style={{ fontFamily: "var(--font-label)", fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-cream)", transition: "color 0.2s" }}>{link.label}</span>
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        {/* Search */}
                        {searchOpen ? (
                            <div style={{ display: "flex", alignItems: "center", gap: 8, animation: "fadeIn 0.2s ease" }}>
                                <input
                                    ref={searchRef}
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    placeholder="Search products..."
                                    style={{
                                        background: "var(--color-obsidian-surface)",
                                        border: "1px solid var(--color-rose-gold)",
                                        color: "var(--color-cream)",
                                        fontFamily: "var(--font-body)",
                                        fontSize: 13,
                                        padding: "8px 14px",
                                        outline: "none",
                                        width: 200,
                                    }}
                                    onKeyDown={e => {
                                        if (e.key === "Escape") { setSearchOpen(false); setSearchQuery(""); }
                                        if (e.key === "Enter" && searchQuery) {
                                            window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
                                        }
                                    }}
                                />
                                <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} style={{ background: "none", border: "none", color: "var(--color-muted)", fontSize: 18 }}>×</button>
                            </div>
                        ) : (
                            <button
                                id="header-search"
                                onClick={() => setSearchOpen(true)}
                                style={{ background: "none", border: "none", color: "var(--color-cream)", padding: 8, display: "flex" }}
                                aria-label="Search"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <circle cx="11" cy="11" r="8" />
                                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                                </svg>
                            </button>
                        )}

                        {/* Theme Toggle */}
                        <button
                            id="theme-toggle"
                            className="btn-theme-toggle"
                            onClick={toggleTheme}
                            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
                        >
                            {isDark ? <SunIcon /> : <MoonIcon />}
                        </button>

                        {/* Cart */}
                        <button
                            id="header-cart"
                            onClick={openCart}
                            aria-label="Open cart"
                            style={{ background: "none", border: "none", color: "var(--color-cream)", padding: 8, display: "flex", position: "relative" }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <path d="M16 10a4 4 0 01-8 0" />
                            </svg>
                            {totalItems > 0 && (
                                <span style={{
                                    position: "absolute", top: 2, right: 2,
                                    width: 18, height: 18, borderRadius: "50%",
                                    background: "var(--color-rose-gold)", color: "var(--color-obsidian)",
                                    fontFamily: "var(--font-label)", fontSize: 10, fontWeight: 700,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    animation: "scaleIn 0.2s ease",
                                }}>
                                    {totalItems > 9 ? "9+" : totalItems}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Toggle */}
                        <button
                            id="mobile-menu-btn"
                            className="mobile-menu-btn"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                            style={{ background: "none", border: "none", color: "var(--color-cream)", padding: 8, display: "none" }}
                        >
                            {mobileOpen ? (
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            ) : (
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Nav Drawer */}
            <div
                style={{
                    position: "fixed",
                    inset: 0,
                    background: "var(--color-obsidian)",
                    zIndex: 95,
                    display: "flex",
                    flexDirection: "column",
                    padding: "100px 32px 60px",
                    transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                    visibility: mobileOpen ? "visible" : "hidden",
                }}
            >
                <div style={{ flex: 1 }}>
                    <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMobile}
                                style={{
                                    textDecoration: "none", display: "block",
                                    fontFamily: "var(--font-heading)", fontSize: "clamp(36px,8vw,52px)",
                                    fontWeight: 300, color: "var(--color-cream)",
                                    padding: "12px 0", borderBottom: "1px solid var(--color-border)",
                                    transition: "color 0.2s, padding-left 0.2s",
                                    transform: mobileOpen ? "translateX(0)" : "translateX(-24px)",
                                    opacity: mobileOpen ? 1 : 0,
                                    transitionDelay: `${i * 60}ms`,
                                }}
                                onMouseEnter={e => { e.currentTarget.style.color = "var(--color-rose-gold)"; e.currentTarget.style.paddingLeft = "8px"; }}
                                onMouseLeave={e => { e.currentTarget.style.color = "var(--color-cream)"; e.currentTarget.style.paddingLeft = "0px"; }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 16 }}>
                        <Link href="/contact" onClick={closeMobile} style={{ fontFamily: "var(--font-label)", fontSize: 12, letterSpacing: "0.12em", color: "var(--color-muted)", textDecoration: "none", textTransform: "uppercase" }}>Contact</Link>
                        <Link href="/faq" onClick={closeMobile} style={{ fontFamily: "var(--font-label)", fontSize: 12, letterSpacing: "0.12em", color: "var(--color-muted)", textDecoration: "none", textTransform: "uppercase" }}>FAQ</Link>
                        <Link href="/about" onClick={closeMobile} style={{ fontFamily: "var(--font-label)", fontSize: 12, letterSpacing: "0.12em", color: "var(--color-muted)", textDecoration: "none", textTransform: "uppercase" }}>Our Story</Link>
                    </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-muted)", letterSpacing: "0.1em" }}>
                        © 2025 LUMÉ SKIN
                    </p>
                    <button
                        onClick={() => { toggleTheme(); closeMobile(); }}
                        style={{ background: "none", border: "1px solid var(--color-border)", color: "var(--color-cream)", padding: "8px 16px", fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.1em", cursor: "pointer" }}
                    >
                        {isDark ? "☀ Light Mode" : "☾ Dark Mode"}
                    </button>
                </div>
            </div>

            {/* Mobile nav backdrop */}
            {mobileOpen && (
                <div
                    onClick={closeMobile}
                    style={{ position: "fixed", inset: 0, zIndex: 94, background: "rgba(0,0,0,0.5)" }}
                />
            )}

            <CartDrawer />

            <style>{`
                .nav-link span { position: relative; }
                .nav-link span::after {
                    content: '';
                    position: absolute;
                    bottom: -4px; left: 0; right: 0;
                    height: 1px;
                    background: var(--color-rose-gold);
                    transform: scaleX(0);
                    transform-origin: right;
                    transition: transform 0.3s ease;
                }
                .nav-link:hover span::after {
                    transform: scaleX(1);
                    transform-origin: left;
                }
                .nav-link:hover span { color: var(--color-rose-gold) !important; }

                @media(max-width: 768px) {
                    #mobile-menu-btn { display: flex !important; }
                }
            `}</style>
        </>
    );
}
