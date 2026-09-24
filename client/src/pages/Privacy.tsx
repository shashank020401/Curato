import { useEffect, useState } from "react";
import {
    ArrowLeft, ArrowUp, Ban, BadgeCheck, Baby, Clock, CreditCard, Database, ExternalLink,
    Globe, Lock, Mail, MapPin, Megaphone, Phone, RefreshCw, Share2,
    ShieldCheck, Target, UserCheck, Cookie, type LucideIcon,
} from "lucide-react";
import { assets } from "../assets/assets";
import { Link } from 'react-router-dom'

const SITE_URL = "https://curato-theta.vercel.app/";
const LAST_UPDATED = "September 24, 2026";
const EMAIL = "edith.connecthello@gmail.com";
const PHONE = "+91 8700000122";

type Block = { sub?: string; text?: string[]; list?: string[] };
type Section = { id: string; title: string; icon: LucideIcon; blocks: Block[] };

const sections: Section[] = [
    {
        id: "information-we-collect", title: "Information we collect", icon: Database,
        blocks: [
            { text: ["When you use Curato, we may collect the following types of information."] },
            {
                sub: "Personal information",
                text: ["When you create an account, place an order, or use certain features, we may collect:"],
                list: ["Your name", "Email address", "Phone number", "Password or authentication information", "Delivery and billing address", "Location information necessary for delivery", "Order and purchase history", "Information you provide when contacting our support team"],
            },
            {
                sub: "Payment information",
                text: ["Payments are processed by our third-party payment providers. We may receive information such as payment status, transaction ID, payment method, and transaction details. We do not unnecessarily store complete credit or debit card numbers on our own servers."],
            },
            {
                sub: "Device and usage information",
                text: ["We may automatically collect certain information when you access Curato, including:"],
                list: ["IP address", "Browser type and version", "Device type", "Operating system", "Pages and features you access", "Date and time of your visits", "General usage and interaction information", "Error and diagnostic information"],
            },
            {
                sub: "Cookies and similar technologies",
                text: ["Curato may use cookies and similar technologies to improve website functionality, remember preferences, understand how users interact with our Service, and provide a better experience."],
            },
        ],
    },
    {
        id: "why-we-collect", title: "Why we collect your information", icon: Target,
        blocks: [{
            text: ["We may use the information we collect for the following purposes:"],
            list: ["Create and manage your Curato account", "Process and deliver your grocery orders", "Process payments and transactions", "Provide order confirmations, invoices, and delivery updates", "Communicate with you about your account or orders", "Provide customer support", "Improve our website, application, products, and services", "Personalize your shopping experience", "Understand customer preferences and usage patterns", "Detect and prevent fraudulent or unauthorized activity", "Maintain the security of our Service", "Comply with applicable laws and legal requirements", "Send promotional communications where permitted by law and, where required, with your consent"],
        }],
    },
    {
        id: "how-we-protect", title: "How we protect your information", icon: Lock,
        blocks: [{
            text: [
                "Curato takes reasonable technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, misuse, or destruction.",
                "We may use appropriate security technologies and practices to protect information transmitted through our Service.",
                "However, no method of transmission over the Internet or electronic storage is completely secure. While we work to protect your information, we cannot guarantee absolute security.",
            ]
        }],
    },
    {
        id: "sharing", title: "Sharing your information", icon: Share2,
        blocks: [{
            text: ["Curato does not sell or rent your personal information to third parties.", "We may share necessary information with trusted third parties when required to provide our services, including:"],
            list: ["Payment processing providers", "Delivery partners and logistics providers", "Technology and hosting providers", "Analytics and service providers", "Customer support providers", "Fraud prevention and security providers"],
        }, {
            text: [
                "For example, delivery-related information such as your name, phone number, and delivery address may be shared with the relevant delivery partner so that your order can be delivered successfully.",
                "We may also disclose information when required by applicable law, legal proceedings, government authorities, or when necessary to protect the rights, safety, or security of Curato, our users, or others.",
            ]
        }],
    },
    {
        id: "payment-security", title: "Payment security", icon: CreditCard,
        blocks: [{
            text: [
                "Payments made through Curato may be processed by third-party payment service providers.",
                "These providers may collect and process payment information according to their own privacy policies and security practices.",
                "Curato does not intentionally store complete payment card information on its own servers unless necessary and legally permitted.",
            ]
        }],
    },
    {
        id: "cookies", title: "Our cookie policy", icon: Cookie,
        blocks: [{
            text: ["Curato may use cookies and similar technologies to:"],
            list: ["Keep you signed in", "Remember your preferences", "Maintain shopping cart functionality", "Understand website traffic and usage", "Improve website performance", "Personalize certain aspects of your experience", "Detect security issues and fraudulent activity"],
        }, { text: ["You may control or disable cookies through your browser settings. However, disabling certain cookies may affect some features or functionality of Curato."] }],
    },
    {
        id: "location", title: "Location information", icon: MapPin,
        blocks: [{
            text: ["Certain Curato features may require location information to provide delivery services. For example, it may be used to:"],
            list: ["Determine delivery availability", "Identify your delivery area", "Help provide accurate delivery instructions", "Improve delivery coordination"],
        }, { text: ["You may control location permissions through your device or browser settings. Disabling location access may affect certain delivery-related features."] }],
    },
    {
        id: "other-websites", title: "Links to other websites", icon: ExternalLink,
        blocks: [{
            text: [
                "Curato may contain links to third-party websites, applications, or services.",
                "If you choose to visit a third-party website or use a third-party service, your activity may be governed by that third party's privacy policy and terms.",
                "Curato is not responsible for the privacy practices, security, or content of third-party websites or services. We encourage you to review the privacy policies of any third-party services you use.",
            ]
        }],
    },
    {
        id: "your-choices", title: "Your privacy choices", icon: UserCheck,
        blocks: [{
            text: ["You may have certain rights regarding your personal information, subject to applicable laws. Depending on the circumstances, you may request to:"],
            list: ["Access the personal information we hold about you", "Correct inaccurate or incomplete information", "Update your account information", "Request deletion of your account or personal information where legally permitted", "Withdraw consent where processing is based on consent", "Opt out of certain promotional communications", "Restrict or object to certain processing where applicable"],
        }, { text: ["You can contact us if you would like to exercise any applicable privacy rights."] }],
    },
    {
        id: "promotions", title: "Promotional communications", icon: Megaphone,
        blocks: [{
            text: ["If you have provided appropriate consent or where permitted by applicable law, Curato may send you promotional communications about:"],
            list: ["New products", "Special offers", "Discounts", "New features", "Services and updates"],
        }, {
            text: [
                "You may unsubscribe from promotional emails by using the unsubscribe option included in the communication or by contacting us.",
                "You may still receive essential communications relating to your account, orders, payments, security, or transactions.",
            ]
        }],
    },
    {
        id: "children", title: "Children's privacy", icon: Baby,
        blocks: [{
            text: [
                "Curato is not intended for children who are not legally permitted to use online shopping services.",
                "We do not knowingly collect personal information from children in violation of applicable laws.",
                "If you believe that a child has provided personal information to us without appropriate consent, please contact us so that we can take appropriate action.",
            ]
        }],
    },
    {
        id: "retention", title: "Data retention", icon: Clock,
        blocks: [{
            text: [
                "We retain personal information only for as long as reasonably necessary to provide our services, maintain business and transaction records, comply with legal obligations, resolve disputes, prevent fraud, and enforce our agreements.",
                "When personal information is no longer required, we may delete, anonymize, or securely dispose of it in accordance with applicable requirements.",
            ]
        }],
    },
    {
        id: "transfers", title: "Data transfers and third-party services", icon: Globe,
        blocks: [{
            text: [
                "Curato may use third-party technology, hosting, payment, analytics, communication, and delivery services.",
                "Depending on where these service providers operate, your information may be processed or stored in locations outside your immediate jurisdiction.",
                "We take reasonable steps to ensure that information is handled in accordance with applicable privacy and data protection requirements.",
            ]
        }],
    },
    {
        id: "restricting", title: "Restricting the collection and use of your data", icon: Ban,
        blocks: [{
            text: [
                "You may choose not to provide certain personal information. However, some information may be necessary to create an account, place an order, make a payment, or complete a delivery.",
                "If you have previously provided personal information to Curato and would like to update, correct, or request deletion of that information, you may contact us using the details below.",
                "Curato will process such requests in accordance with applicable laws and our legitimate operational requirements.",
            ]
        }],
    },
    {
        id: "changes", title: "Changes to this policy", icon: RefreshCw,
        blocks: [{
            text: [
                "Curato reserves the right to modify this Privacy Policy at any time.",
                "When we make significant changes, we may update the “Last Updated” date and, where appropriate, provide additional notice.",
                "We recommend reviewing this page periodically to stay informed about how we protect your information.",
            ]
        }],
    },
];

export default function PrivacyPolicy() {
    const [active, setActive] = useState(sections[0].id);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
            { rootMargin: "-20% 0px -70% 0px" }
        );
        sections.forEach((s) => {
            const el = document.getElementById(s.id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

    return (
        <div className="min-h-screen bg-[#F7FAF6] text-[#16281E] antialiased">
            {/* Header */}
            <header className="sticky top-0 z-30 border-b border-[#16281E]/10 bg-[#F7FAF6]/90 backdrop-blur">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
                    <a href='/' className="flex items-center gap-3" aria-label="Curato home">
                        <div>
                            <Link to='/' className='flex items-center gap-2 text-[22px] font-medium shrink-0'>
                                <img src={assets.logo} alt='Logo' className='w-40 h-30 object-contain' />
                            </Link>
                        </div>

                    </a>
                    <a href={SITE_URL} className="inline-flex items-center gap-2 rounded-full border border-[#1F6B4A]/25 px-4 py-2 text-sm font-medium text-[#1F6B4A] transition hover:bg-[#1F6B4A] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6B4A]">
                        <ArrowLeft className="h-4 w-4" /> Back to Curato
                    </a>
                </div>
            </header>

            {/* Hero */}
            <section className="bg-[#123B2A] text-white">
                <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-sm text-[#BFE3CF]">
                        <ShieldCheck className="h-4 w-4" /> Your data, handled with care
                    </div>
                    <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                        Privacy Policy
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CFE6D8] sm:text-lg">
                        This policy explains how Curato collects, uses, protects, and handles your personal information when you visit or use our website, application, and related services.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3 text-sm">
                        <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2"><Clock className="h-4 w-4 text-[#F2B84B]" /> Last updated {LAST_UPDATED}</span>
                        <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2"><BadgeCheck className="h-4 w-4 text-[#F2B84B]" /> We never sell or rent your personal information</span>
                    </div>
                </div>
            </section>

            {/* Body */}
            <div className="mx-auto max-w-6xl gap-12 px-5 py-10 lg:grid lg:grid-cols-[260px_1fr] lg:py-14">
                {/* Mobile nav */}
                <nav className="sticky top-[65px] z-20 -mx-5 mb-8 overflow-x-auto border-b border-[#16281E]/10 bg-[#F7FAF6] px-5 py-3 lg:hidden" aria-label="Sections">
                    <div className="flex gap-2 whitespace-nowrap">
                        {sections.map((s) => (
                            <button key={s.id} onClick={() => go(s.id)}
                                className={`rounded-full px-3 py-1.5 text-sm transition ${active === s.id ? "bg-[#1F6B4A] text-white" : "bg-white text-[#16281E]/70 ring-1 ring-[#16281E]/10"}`}>
                                {s.title}
                            </button>
                        ))}
                    </div>
                </nav>

                {/* Desktop sidebar */}
                <aside className="hidden lg:block">
                    <nav className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto pr-2" aria-label="Sections">
                        <p className="mb-3 text-sm font-semibold text-[#16281E]/60">On this page</p>
                        <ul className="space-y-0.5 border-l border-[#16281E]/10">
                            {sections.map((s) => (
                                <li key={s.id}>
                                    <button onClick={() => go(s.id)}
                                        className={`-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-sm transition ${active === s.id ? "border-[#1F6B4A] font-medium text-[#1F6B4A]" : "border-transparent text-[#16281E]/65 hover:text-[#16281E]"}`}>
                                        {s.title}
                                    </button>
                                </li>
                            ))}
                            <li>
                                <button onClick={() => go("contact")}
                                    className={`-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-sm transition ${active === "contact" ? "border-[#1F6B4A] font-medium text-[#1F6B4A]" : "border-transparent text-[#16281E]/65 hover:text-[#16281E]"}`}>
                                    Contact us
                                </button>
                            </li>
                        </ul>
                    </nav>
                </aside>

                <main className="min-w-0">
                    <p className="rounded-2xl border border-[#1F6B4A]/15 bg-[#E6F2EA] p-5 text-[15px] leading-relaxed text-[#16281E]/85">
                        By accessing or using Curato, you agree to the practices described in this Privacy Policy. If you do not agree, please do not use our Service. We may update this policy from time to time; changes will be posted here with a new “Last Updated” date.
                    </p>

                    <div className="mt-4 divide-y divide-[#16281E]/10">
                        {sections.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <section key={s.id} id={s.id} className="scroll-mt-40 py-9 lg:scroll-mt-24">
                                    <div className="flex items-start gap-4">
                                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1F6B4A] text-white">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <div className="min-w-0 flex-1">
                                            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                                                <span className="mr-2 text-[#1F6B4A]/60">{i + 1}.</span>{s.title}
                                            </h2>
                                            <div className="mt-4 space-y-5">
                                                {s.blocks.map((b, bi) => (
                                                    <div key={bi} className="space-y-3">
                                                        {b.sub && <h3 className="text-base font-semibold text-[#1F6B4A]">{b.sub}</h3>}
                                                        {b.text?.map((t, ti) => (
                                                            <p key={ti} className="max-w-[70ch] text-[15px] leading-7 text-[#16281E]/80">{t}</p>
                                                        ))}
                                                        {b.list && (
                                                            <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
                                                                {b.list.map((item) => (
                                                                    <li key={item} className="flex items-start gap-2.5 text-[15px] leading-6 text-[#16281E]/80">
                                                                        <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6B4A]" />
                                                                        <span>{item}</span>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            );
                        })}
                    </div>

                    {/* Contact */}
                    <section id="contact" className="mt-6 scroll-mt-40 rounded-3xl bg-[#123B2A] p-7 text-white sm:p-10 lg:scroll-mt-24">
                        <h2 className="text-2xl font-semibold tracking-tight">{sections.length + 1}. Contact us</h2>
                        <p className="mt-2 max-w-xl text-[#CFE6D8]">
                            Questions, concerns, or requests about this Privacy Policy or your personal information? Reach out and we will make reasonable efforts to respond within an appropriate period.
                        </p>
                        <div className="mt-7 grid gap-3 sm:grid-cols-3">
                            <div className="rounded-2xl bg-white/10 p-4">
                                <MapPin className="h-5 w-5 text-[#F2B84B]" />
                                <p className="mt-3 text-sm text-[#BFE3CF]">Location</p>
                                <p className="font-medium">Banglore, Karnataka, India</p>
                            </div>
                            <a href={`mailto:${EMAIL}`} className="rounded-2xl bg-white/10 p-4 transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B]">
                                <Mail className="h-5 w-5 text-[#F2B84B]" />
                                <p className="mt-3 text-sm text-[#BFE3CF]">Email</p>
                                <p className="break-all font-medium">{EMAIL}</p>
                            </a>
                            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="rounded-2xl bg-white/10 p-4 transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B84B]">
                                <Phone className="h-5 w-5 text-[#F2B84B]" />
                                <p className="mt-3 text-sm text-[#BFE3CF]">Phone</p>
                                <p className="font-medium">{PHONE}</p>
                            </a>
                        </div>
                    </section>
                </main>
            </div>

            {/* Footer */}
            <footer className="border-t border-[#16281E]/10">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-6 text-sm text-[#16281E]/60 sm:flex-row">
                    <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        className="inline-flex items-center gap-2 font-medium text-[#1F6B4A] hover:underline">
                        <ArrowUp className="h-4 w-4" /> Back to top
                    </button>
                </div>
            </footer>
        </div>
    );
}

