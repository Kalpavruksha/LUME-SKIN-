import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
    return (
        <div style={{ background: "var(--color-obsidian)", minHeight: "100vh" }}>
            <div style={{ background: "var(--color-obsidian-light)", borderBottom: "1px solid var(--color-border)", padding: "56px 0 40px" }}>
                <div className="container-lume">
                    <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: 300 }}>Privacy Policy</h1>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--color-muted)", marginTop: 12 }}>Last updated: March 2025</p>
                </div>
            </div>
            <div className="container-lume" style={{ padding: "80px 24px", maxWidth: 800 }}>
                {[
                    { title: "Information We Collect", content: "We collect information you provide directly when placing orders (name, email, shipping address, payment details), browsing data (pages visited, time spent, referring URLs), and device data (browser type, IP address, operating system). This helps us deliver and improve our service." },
                    { title: "How We Use Your Information", content: "We use your data to process and fulfill orders, communicate about your purchase, improve our products and website experience, send marketing communications (with your consent), prevent fraud, and comply with legal obligations." },
                    { title: "Sharing Your Information", content: "We do not sell your personal data. We share data with trusted partners who help us operate our business: payment processors (Stripe), shipping providers (UPS, FedEx), email platforms (Klaviyo), and analytics tools (Google Analytics). All partners are bound by strict data protection agreements." },
                    { title: "Cookies", content: "We use essential cookies for site functionality, performance cookies to analyze usage, and marketing cookies to personalize advertising. You can manage cookie preferences through your browser settings or our cookie banner." },
                    { title: "Your Rights", content: "Depending on your location, you may have rights to access, correct, delete, or port your personal data. EU/UK residents have rights under GDPR. California residents have rights under CCPA. To exercise any rights, email privacy@lumeskin.com." },
                    { title: "Data Retention", content: "We retain your data for as long as necessary to provide services and comply with legal obligations. Order data is retained for 7 years for tax purposes. Marketing preferences are retained until you unsubscribe." },
                    { title: "Contact Us", content: "For privacy inquiries, contact our Privacy Officer at privacy@lumeskin.com or by mail at LUMÉ SKIN Inc., 123 Beauty Lane, New York, NY 10001." },
                ].map((section, i) => (
                    <section key={i} style={{ marginBottom: 48 }}>
                        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 28, fontWeight: 300, color: "var(--color-cream)", marginBottom: 16 }}>{section.title}</h2>
                        <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.85, color: "rgba(245,240,232,0.7)" }}>{section.content}</p>
                    </section>
                ))}
            </div>
        </div>
    );
}
