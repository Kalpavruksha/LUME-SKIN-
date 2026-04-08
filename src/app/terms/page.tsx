import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
    const sections = [
        { title: "Acceptance of Terms", content: "By accessing or using the LUMÉ SKIN website and purchasing our products, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree, please do not use our service." },
        { title: "Product Use", content: "LUMÉ SKIN products are intended for personal, non-commercial use. Products are intended for external use only unless otherwise stated. We recommend patch testing before full application. Consult a dermatologist if you have underlying skin conditions." },
        { title: "Pricing & Payment", content: "All prices are in USD and are subject to change without notice. We accept major credit cards, PayPal, and Shop Pay. Payment is processed securely and we do not store card details. Orders are confirmed after successful payment processing." },
        { title: "Order Processing", content: "Orders are processed within 1–2 business days. We reserve the right to cancel orders due to stock availability, pricing errors, or suspected fraud. You will be fully refunded for any cancelled orders." },
        { title: "Intellectual Property", content: "All content on the LUMÉ SKIN website including text, graphics, logos, images, product descriptions, and software is owned by or licensed to LUMÉ SKIN Inc. Unauthorized reproduction or distribution is strictly prohibited." },
        { title: "Limitation of Liability", content: "To the maximum extent permitted by law, LUMÉ SKIN shall not be liable for indirect, incidental, or consequential damages arising from your use of our products or website. Our total liability is limited to the amount paid for the product in question." },
        { title: "Governing Law", content: "These terms are governed by the laws of the State of New York, USA. Any disputes shall be resolved in the courts of New York County, New York." },
        { title: "Changes to Terms", content: "We reserve the right to modify these terms at any time. Changes are effective immediately upon posting. Continued use of our service constitutes acceptance of updated terms." },
    ];

    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            <div style={{ background: "var(--color-obsidian-light)", borderBottom: "1px solid var(--color-border)", padding: "56px 0 40px" }}>
                <div className="container-lume">
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}>Terms of Service</h1>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", marginTop: 12 }}>Last updated: March 2025</p>
                </div>
            </div>
            <div className="container-lume" style={{ padding: "80px 24px", maxWidth: 800 }}>
                {sections.map((s, i) => (
                    <section key={i} style={{ marginBottom: 48 }}>
                        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 300, color: "var(--color-cream)", marginBottom: 16 }}>{i + 1}. {s.title}</h2>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.85, color: "rgba(245,240,232,0.7)" }}>{s.content}</p>
                    </section>
                ))}
            </div>
        </div>
    );
}
