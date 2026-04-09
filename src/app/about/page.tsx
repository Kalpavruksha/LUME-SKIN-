import React from "react";
import type { Metadata } from "next";
import { DottedSurface } from "@/components/ui/dotted-surface";

export const metadata: Metadata = {
    title: "About Us",
    description: "LUMÉ SKIN was born from a simple belief: skincare should work. Learn our story, our mission, and the ingredients we swear by.",
};

export default function AboutPage() {
    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }} className="relative isolate overflow-hidden">
            <DottedSurface className="opacity-50 pointer-events-none" />
            {/* Hero */}
            <div style={{ position: "relative", height: 420, overflow: "hidden" }}>
                <img src="https://images.pexels.com/photos/3762402/pexels-photo-3762402.jpeg?auto=compress&cs=tinysrgb&w=1800" alt="LUMÉ SKIN About" style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,10,10,0.3) 0%, rgba(10,10,10,0.95) 100%)" }} />
                <div style={{ position: "absolute", bottom: 60, left: 0, right: 0 }}>
                    <div className="container-lume">
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 12 }}>Our Story</p>
                        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(44px, 6vw, 80px)", fontWeight: 300, lineHeight: 1.1 }}>
                            Skin Science,<br />Simplified.
                        </h1>
                    </div>
                </div>
            </div>

            <div className="container-lume px-4 py-12 md:py-20">
                {/* Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center mb-16 md:mb-24">
                    <div>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 16 }}>Our Mission</p>
                        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 300, lineHeight: 1.2, marginBottom: 24, color: "var(--color-cream)" }}>
                            We believe great skin shouldn&apos;t require a chemistry degree.
                        </h2>
                        <div className="divider-gold" />
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.85, color: "color-mix(in srgb, var(--color-cream) 70%, transparent)", marginTop: 24, marginBottom: 20 }}>
                            LUMÉ SKIN was founded in 2023 by a team of dermatologists, cosmetic chemists, and clean beauty advocates who were tired of overpromising products that underdelivered.
                        </p>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.85, color: "color-mix(in srgb, var(--color-cream) 70%, transparent)" }}>
                            We set out to build a brand where every formula is backed by peer-reviewed science, every ingredient is there for a reason, and every product is accessible without sacrificing quality. The result is LUMÉ SKIN — premium, clean, clinically-proven skincare for everyone who wants real results.
                        </p>
                    </div>
                    <div style={{ position: "relative" as const }}>
                        <img src="https://images.pexels.com/photos/3762885/pexels-photo-3762885.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Our lab" style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", border: "1px solid var(--color-border)" }} />
                        <div style={{ position: "absolute", bottom: -20, right: -20, background: "var(--color-rose-gold)", color: "var(--color-obsidian)", padding: "20px 24px" }}>
                            <p style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300 }}>2023</p>
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 10, fontWeight: 700, letterSpacing: "0.15em", textTransform: "uppercase" as const }}>Founded</p>
                        </div>
                    </div>
                </div>

                {/* Values */}
                <div className="mb-16 md:mb-24">
                    <div className="text-center mb-10 md:mb-16">
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 14 }}>What We Stand For</p>
                        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 300, color: "var(--color-cream)" }}>Our Values</h2>
                        <div className="divider-gold" style={{ margin: "18px auto 0" }} />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {[
                            { title: "Science First", icon: "🔬", desc: "Every formula is developed with cosmetic chemists and validated through independent clinical trials. We don't guess — we prove." },
                            { title: "Radical Transparency", icon: "🌿", desc: "We share every ingredient, every concentration, every sourcing decision. You deserve to know exactly what goes on your skin." },
                            { title: "Clean Without Compromise", icon: "✦", desc: "We exclude 1,400+ questionable chemicals, but we never compromise on efficacy. Clean can be powerful — we prove it every day." },
                            { title: "Cruelty Free, Always", icon: "🐰", desc: "We are Leaping Bunny certified. No animal testing, ever. No exceptions, no loopholes." },
                            { title: "Sustainable Future", icon: "♻️", desc: "Our packaging uses 80% post-consumer recycled materials. We offset 100% of our shipping carbon footprint." },
                            { title: "Derm Tested, Derm Approved", icon: "⚕️", desc: "All products are patch-tested and evaluated by independent dermatologists before every launch." },
                        ].map((val, i) => (
                            <div key={i} style={{ background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)", padding: 32 }}>
                                <p style={{ fontSize: 32, marginBottom: 16 }}>{val.icon}</p>
                                <h3 style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 700, color: "var(--color-cream)", letterSpacing: "0.06em", marginBottom: 12 }}>{val.title}</h3>
                                <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", lineHeight: 1.7 }}>{val.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stats */}
                <div className="bg-[var(--color-obsidian-surface)] border border-[var(--color-border)] p-10 md:p-14 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-5 text-center">
                    {[
                        { num: "28K+", label: "Happy Customers" },
                        { num: "98%", label: "See Results in 30 Days" },
                        { num: "4.9★", label: "Average Rating" },
                        { num: "8", label: "Award-Winning Products" },
                    ].map((stat, i) => (
                        <div key={i}>
                            <p style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(36px, 5vw, 52px)", fontWeight: 300, color: "var(--color-rose-gold)", lineHeight: 1 }}>{stat.num}</p>
                            <p style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-muted)", marginTop: 8 }}>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
