"use client";
import React, { useState } from "react";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);
    const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            <div style={{ background: "var(--color-obsidian-light)", borderBottom: "1px solid var(--color-border)", padding: "56px 0 40px" }}>
                <div className="container-lume">
                    <p style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.25em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 12 }}>Get In Touch</p>
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}>Contact Us</h1>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--color-muted)", marginTop: 12, maxWidth: 480 }}>We typically reply within 24 hours on business days.</p>
                </div>
            </div>

            <div className="container-lume" style={{ padding: "80px 24px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 80 }}>
                    {/* Contact info */}
                    <div>
                        {[
                            { icon: "✉", title: "Email", value: "hello@lumeskin.com", sub: "Replies within 24hrs" },
                            { icon: "⏰", title: "Hours", value: "Mon–Fri, 9am–6pm EST", sub: "We&apos;re humans, not bots" },
                            { icon: "📦", title: "Order Issues", value: "orders@lumeskin.com", sub: "For tracking & returns" },
                        ].map((item, i) => (
                            <div key={i} style={{ marginBottom: 36 }}>
                                <p style={{ fontSize: 24, marginBottom: 10 }}>{item.icon}</p>
                                <p style={{ fontFamily: "var(--font-label)", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 4 }}>{item.title}</p>
                                <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--color-cream)" }} dangerouslySetInnerHTML={{ __html: item.value }} />
                                <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--color-muted)" }} dangerouslySetInnerHTML={{ __html: item.sub }} />
                            </div>
                        ))}
                    </div>

                    {/* Form */}
                    <div>
                        {submitted ? (
                            <div style={{ background: "var(--color-obsidian-surface)", border: "1px solid rgba(201,149,108,0.4)", padding: 48, textAlign: "center" }}>
                                <p style={{ fontSize: 40, marginBottom: 16 }}>✦</p>
                                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 36, fontWeight: 300, marginBottom: 12 }}>Message Received!</h2>
                                <p style={{ fontFamily: "var(--font-body)", fontSize: 15, color: "var(--color-muted)" }}>We&apos;ll get back to you within 24 hours.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" as const, gap: 16 }}>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div>
                                        <label style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Name</label>
                                        <input id="contact-name" className="input-lume" type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
                                    </div>
                                    <div>
                                        <label style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Email</label>
                                        <input id="contact-email" className="input-lume" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Subject</label>
                                    <input id="contact-subject" className="input-lume" type="text" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="What can we help with?" />
                                </div>
                                <div>
                                    <label style={{ fontFamily: "var(--font-label)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-muted)", display: "block", marginBottom: 8 }}>Message</label>
                                    <textarea id="contact-message" className="input-lume" required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us more..." style={{ minHeight: 160, resize: "vertical", fontFamily: "var(--font-body)" }} />
                                </div>
                                <button id="contact-submit" type="submit" className="btn-primary" style={{ alignSelf: "flex-start", padding: "14px 40px" }}>
                                    Send Message →
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
