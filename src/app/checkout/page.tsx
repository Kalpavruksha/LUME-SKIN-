"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

type Step = "info" | "shipping" | "payment" | "confirm";

const STEPS: { id: Step; label: string }[] = [
    { id: "info",     label: "Contact" },
    { id: "shipping", label: "Shipping" },
    { id: "payment",  label: "Payment" },
    { id: "confirm",  label: "Confirm" },
];

export default function CheckoutPage() {
    const { items, subtotal, clearCart } = useCart();
    const [step, setStep]           = useState<Step>("info");
    const [ordered, setOrdered]     = useState(false);
    const [form, setForm]           = useState({
        email: "", firstName: "", lastName: "", phone: "",
        address: "", city: "", state: "", zip: "", country: "United States",
        shipping: "standard",
        cardNum: "", expiry: "", cvv: "", nameOnCard: "",
    });

    const shipping  = form.shipping === "express" ? 14.99 : subtotal >= 65 ? 0 : 8.99;
    const tax       = +(subtotal * 0.08).toFixed(2);
    const total     = +(subtotal + shipping + tax).toFixed(2);

    const update = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

    const next = () => {
        const order: Step[] = ["info", "shipping", "payment", "confirm"];
        const idx = order.indexOf(step);
        if (idx < order.length - 1) setStep(order[idx + 1]);
    };

    const placeOrder = () => {
        setOrdered(true);
        clearCart();
    };

    if (items.length === 0 && !ordered) {
        return (
            <div style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24 }}>
                <p style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 300 }}>Your bag is empty</p>
                <Link href="/products">
                    <button className="btn-primary">Continue Shopping</button>
                </Link>
            </div>
        );
    }

    if (ordered) {
        return (
            <div style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, padding: "80px 24px", textAlign: "center" }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "rgba(201,149,108,0.15)", border: "1px solid var(--color-rose-gold)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>✦</div>
                <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(32px,5vw,56px)", fontWeight: 300 }}>Order Confirmed!</h1>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 16, color: "var(--color-muted)", maxWidth: 480, lineHeight: 1.7 }}>
                    Thank you, {form.firstName}! Your order has been placed. A confirmation email will be sent to <strong style={{ color: "var(--color-rose-gold)" }}>{form.email}</strong>.
                </p>
                <p style={{ fontFamily: "var(--font-label)", fontSize: 13, color: "var(--color-muted)" }}>Order Total: <span style={{ color: "var(--color-cream)", fontWeight: 600 }}>${total}</span></p>
                <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                    <Link href="/products"><button className="btn-primary">Continue Shopping</button></Link>
                    <Link href="/"><button className="btn-secondary">Back to Home</button></Link>
                </div>
            </div>
        );
    }

    const inputStyle: React.CSSProperties = {
        width: "100%", background: "var(--color-obsidian-surface)",
        border: "1px solid var(--color-border)", color: "var(--color-cream)",
        fontFamily: "var(--font-body)", fontSize: 15, padding: "13px 16px",
        outline: "none", transition: "border-color 0.2s",
    };

    const labelStyle: React.CSSProperties = {
        fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.12em",
        textTransform: "uppercase", color: "var(--color-muted)", marginBottom: 6, display: "block",
    };

    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            {/* Header bar */}
            <div style={{ borderBottom: "1px solid var(--color-border)", padding: "20px 0" }}>
                <div className="container-lume" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Link href="/" style={{ textDecoration: "none" }}>
                        <span style={{ fontFamily: "var(--font-heading)", fontSize: 24, fontWeight: 300, color: "var(--color-cream)" }}>
                            LUM<span style={{ color: "var(--color-rose-gold)" }}>É</span>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 9, fontWeight: 700, color: "var(--color-muted)", marginLeft: 5, letterSpacing: "0.2em" }}>SKIN</span>
                        </span>
                    </Link>
                    {/* Steps */}
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        {STEPS.map((s, i) => (
                            <React.Fragment key={s.id}>
                                <span style={{
                                    fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                    color: s.id === step ? "var(--color-rose-gold)" : STEPS.indexOf(STEPS.find(x => x.id === step)!) > i ? "var(--color-muted)" : "var(--color-border)",
                                    fontWeight: s.id === step ? 700 : 400,
                                }}>
                                    {s.label}
                                </span>
                                {i < STEPS.length - 1 && <span style={{ color: "var(--color-border)", fontSize: 10 }}>›</span>}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>

            <div className="container-lume" style={{ padding: "60px 24px", display: "grid", gridTemplateColumns: "1fr 420px", gap: 80, alignItems: "start" }}>
                {/* Left: Forms */}
                <div>
                    {/* ── STEP: Contact Info ───────────────────────────── */}
                    {step === "info" && (
                        <div>
                            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 300, marginBottom: 32 }}>Contact Information</h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                                <div>
                                    <label style={labelStyle}>Email</label>
                                    <input id="checkout-email" type="email" value={form.email} onChange={e => update("email", e.target.value)} style={inputStyle} placeholder="you@example.com" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} required />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                    <div>
                                        <label style={labelStyle}>First Name</label>
                                        <input id="checkout-fname" type="text" value={form.firstName} onChange={e => update("firstName", e.target.value)} style={inputStyle} placeholder="Jane" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>Last Name</label>
                                        <input id="checkout-lname" type="text" value={form.lastName} onChange={e => update("lastName", e.target.value)} style={inputStyle} placeholder="Smith" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                    </div>
                                </div>
                                <div>
                                    <label style={labelStyle}>Phone (optional)</label>
                                    <input id="checkout-phone" type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} style={inputStyle} placeholder="+1 (555) 000-0000" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                </div>
                                <button id="checkout-next-info" onClick={next} className="btn-primary" style={{ marginTop: 8 }} disabled={!form.email || !form.firstName}>
                                    Continue to Shipping →
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ── STEP: Shipping ──────────────────────────────── */}
                    {step === "shipping" && (
                        <div>
                            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 300, marginBottom: 32 }}>Shipping Address</h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                                <div>
                                    <label style={labelStyle}>Address</label>
                                    <input id="checkout-address" type="text" value={form.address} onChange={e => update("address", e.target.value)} style={inputStyle} placeholder="123 Main Street" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 120px", gap: 16 }}>
                                    <div>
                                        <label style={labelStyle}>City</label>
                                        <input id="checkout-city" type="text" value={form.city} onChange={e => update("city", e.target.value)} style={inputStyle} placeholder="New York" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>State</label>
                                        <input id="checkout-state" type="text" value={form.state} onChange={e => update("state", e.target.value)} style={inputStyle} placeholder="NY" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>ZIP</label>
                                        <input id="checkout-zip" type="text" value={form.zip} onChange={e => update("zip", e.target.value)} style={inputStyle} placeholder="10001" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                    </div>
                                </div>
                                <div>
                                    <label style={labelStyle}>Country</label>
                                    <select id="checkout-country" value={form.country} onChange={e => update("country", e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
                                        {["United States", "Canada", "United Kingdom", "Australia", "Germany", "France", "Japan", "Singapore"].map(c => <option key={c}>{c}</option>)}
                                    </select>
                                </div>

                                {/* Shipping options */}
                                <div>
                                    <label style={{ ...labelStyle, marginBottom: 12 }}>Shipping Method</label>
                                    {[
                                        { id: "standard", label: "Standard Shipping (5–7 days)", price: subtotal >= 65 ? "FREE" : "$8.99" },
                                        { id: "express",  label: "Express Shipping (2–3 days)",  price: "$14.99" },
                                    ].map(opt => (
                                        <div
                                            key={opt.id}
                                            onClick={() => update("shipping", opt.id)}
                                            style={{
                                                display: "flex", alignItems: "center", justifyContent: "space-between",
                                                padding: "16px 18px", marginBottom: 10, cursor: "pointer",
                                                border: `1px solid ${form.shipping === opt.id ? "var(--color-rose-gold)" : "var(--color-border)"}`,
                                                background: form.shipping === opt.id ? "rgba(201,149,108,0.06)" : "transparent",
                                                transition: "all 0.2s",
                                            }}
                                        >
                                            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                                                <div style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${form.shipping === opt.id ? "var(--color-rose-gold)" : "var(--color-border)"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                                    {form.shipping === opt.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--color-rose-gold)" }} />}
                                                </div>
                                                <span style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-cream)" }}>{opt.label}</span>
                                            </div>
                                            <span style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 600, color: opt.price === "FREE" ? "#4a7c5e" : "var(--color-cream)" }}>{opt.price}</span>
                                        </div>
                                    ))}
                                </div>

                                <div style={{ display: "flex", gap: 12 }}>
                                    <button onClick={() => setStep("info")} className="btn-secondary" style={{ flex: 1, justifyContent: "center" }}>← Back</button>
                                    <button id="checkout-next-shipping" onClick={next} className="btn-primary" style={{ flex: 2 }} disabled={!form.address || !form.city}>
                                        Continue to Payment →
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── STEP: Payment ───────────────────────────────── */}
                    {step === "payment" && (
                        <div>
                            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 300, marginBottom: 8 }}>Payment</h2>
                            <p style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--color-muted)", marginBottom: 32 }}>
                                🔒 &nbsp;Your payment information is encrypted and secure.
                            </p>
                            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                                <div>
                                    <label style={labelStyle}>Name on Card</label>
                                    <input id="checkout-card-name" type="text" value={form.nameOnCard} onChange={e => update("nameOnCard", e.target.value)} style={inputStyle} placeholder="Jane Smith" onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                </div>
                                <div>
                                    <label style={labelStyle}>Card Number</label>
                                    <input
                                        id="checkout-card-num"
                                        type="text"
                                        value={form.cardNum}
                                        onChange={e => {
                                            const v = e.target.value.replace(/\D/g, "").slice(0, 16);
                                            update("cardNum", v.replace(/(.{4})/g, "$1 ").trim());
                                        }}
                                        style={inputStyle}
                                        placeholder="1234 5678 9012 3456"
                                        maxLength={19}
                                        onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"}
                                        onBlur={e => e.target.style.borderColor = "var(--color-border)"}
                                    />
                                </div>
                                <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
                                    <div>
                                        <label style={labelStyle}>Expiry Date</label>
                                        <input
                                            id="checkout-expiry"
                                            type="text"
                                            value={form.expiry}
                                            onChange={e => {
                                                let v = e.target.value.replace(/\D/g, "").slice(0, 4);
                                                if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
                                                update("expiry", v);
                                            }}
                                            style={inputStyle}
                                            placeholder="MM/YY"
                                            maxLength={5}
                                            onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"}
                                            onBlur={e => e.target.style.borderColor = "var(--color-border)"}
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>CVV</label>
                                        <input id="checkout-cvv" type="text" value={form.cvv} onChange={e => update("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))} style={inputStyle} placeholder="•••" maxLength={4} onFocus={e => e.target.style.borderColor = "var(--color-rose-gold)"} onBlur={e => e.target.style.borderColor = "var(--color-border)"} />
                                    </div>
                                </div>

                                {/* Accepted cards */}
                                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                                    {["VISA", "MC", "AMEX", "PAYPAL"].map(c => (
                                        <div key={c} style={{ padding: "4px 10px", border: "1px solid var(--color-border)", fontFamily: "var(--font-label)", fontSize: 10, color: "var(--color-muted)", letterSpacing: "0.05em" }}>{c}</div>
                                    ))}
                                </div>

                                <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                                    <button onClick={() => setStep("shipping")} className="btn-secondary" style={{ flex: 1, justifyContent: "center" }}>← Back</button>
                                    <button id="checkout-next-payment" onClick={next} className="btn-primary" style={{ flex: 2 }} disabled={!form.cardNum || !form.expiry || !form.cvv}>
                                        Review Order →
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── STEP: Review & Confirm ───────────────────────── */}
                    {step === "confirm" && (
                        <div>
                            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 300, marginBottom: 32 }}>Review Your Order</h2>
                            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                                {/* Review sections */}
                                {[
                                    { title: "Contact", values: [`${form.firstName} ${form.lastName}`, form.email], onEdit: () => setStep("info") },
                                    { title: "Ship To", values: [`${form.address}`, `${form.city}, ${form.state} ${form.zip}`, form.country], onEdit: () => setStep("shipping") },
                                    { title: "Payment", values: [`•••• •••• •••• ${form.cardNum.replace(/\s/g, "").slice(-4)}`], onEdit: () => setStep("payment") },
                                ].map(sec => (
                                    <div key={sec.title} style={{ display: "flex", justifyContent: "space-between", padding: "20px", border: "1px solid var(--color-border)", background: "var(--color-obsidian-surface)" }}>
                                        <div>
                                            <p style={{ fontFamily: "var(--font-label)", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--color-rose-gold)", marginBottom: 8 }}>{sec.title}</p>
                                            {sec.values.map((v, i) => <p key={i} style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-cream)", lineHeight: 1.8 }}>{v}</p>)}
                                        </div>
                                        <button onClick={sec.onEdit} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-rose-gold)", letterSpacing: "0.1em", textTransform: "uppercase", alignSelf: "flex-start" }}>Edit</button>
                                    </div>
                                ))}

                                <div style={{ display: "flex", gap: 12 }}>
                                    <button onClick={() => setStep("payment")} className="btn-secondary" style={{ flex: 1, justifyContent: "center" }}>← Back</button>
                                    <button id="place-order" onClick={placeOrder} className="btn-primary" style={{ flex: 2, fontSize: 13 }}>
                                        Place Order — ${total}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Right: Order Summary */}
                <div style={{ position: "sticky" as const, top: 24, background: "var(--color-obsidian-surface)", border: "1px solid var(--color-border)", padding: 28 }}>
                    <h3 style={{ fontFamily: "var(--font-label)", fontSize: 12, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 24, color: "var(--color-cream)" }}>Order Summary</h3>

                    <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
                        {items.map((item) => (
                            <div key={item.product.id} style={{ display: "flex", gap: 14, alignItems: "center" }}>
                                <div style={{ position: "relative", width: 64, height: 64, flexShrink: 0, overflow: "hidden", background: "var(--color-obsidian-light)" }}>
                                    <Image src={item.product.images[0]} alt={item.product.name} fill style={{ objectFit: "cover" }} sizes="64px" />
                                    <div style={{ position: "absolute", top: -6, right: -6, width: 20, height: 20, borderRadius: "50%", background: "var(--color-rose-gold)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-label)", fontSize: 10, fontWeight: 700, color: "var(--color-obsidian)" }}>{item.quantity}</div>
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <p style={{ fontFamily: "var(--font-label)", fontSize: 12, fontWeight: 600, color: "var(--color-cream)", lineHeight: 1.4 }}>{item.product.name}</p>
                                    {item.variant && <p style={{ fontFamily: "var(--font-label)", fontSize: 10, color: "var(--color-muted)", marginTop: 2 }}>{item.variant}</p>}
                                </div>
                                <p style={{ fontFamily: "var(--font-label)", fontSize: 14, fontWeight: 600, color: "var(--color-cream)", flexShrink: 0 }}>${(item.product.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                        {[
                            { label: "Subtotal", value: `$${subtotal.toFixed(2)}` },
                            { label: "Shipping", value: shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}` },
                            { label: "Tax (8%)", value: `$${tax.toFixed(2)}` },
                        ].map(row => (
                            <div key={row.label} style={{ display: "flex", justifyContent: "space-between" }}>
                                <span style={{ fontFamily: "var(--font-label)", fontSize: 12, color: "var(--color-muted)", letterSpacing: "0.05em" }}>{row.label}</span>
                                <span style={{ fontFamily: "var(--font-label)", fontSize: 13, color: row.value === "FREE" ? "#4a7c5e" : "var(--color-cream)" }}>{row.value}</span>
                            </div>
                        ))}
                        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid var(--color-border)", paddingTop: 14, marginTop: 4 }}>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 13, fontWeight: 700, color: "var(--color-cream)", letterSpacing: "0.05em" }}>TOTAL</span>
                            <span style={{ fontFamily: "var(--font-label)", fontSize: 18, fontWeight: 700, color: "var(--color-rose-gold)" }}>${total}</span>
                        </div>
                    </div>

                    <div style={{ marginTop: 24, padding: "14px 16px", background: "rgba(201,149,108,0.07)", border: "1px solid rgba(201,149,108,0.2)" }}>
                        <p style={{ fontFamily: "var(--font-label)", fontSize: 11, color: "var(--color-rose-gold)", letterSpacing: "0.05em", lineHeight: 1.7 }}>
                            🔒 SSL Encrypted &nbsp;·&nbsp; 30-Day Returns &nbsp;·&nbsp; Derm Tested
                        </p>
                    </div>
                </div>
            </div>

            <style>{`
                @media(max-width: 900px) {
                    .checkout-grid { grid-template-columns: 1fr !important; }
                    .checkout-summary { position: static !important; }
                }
            `}</style>
        </div>
    );
}
