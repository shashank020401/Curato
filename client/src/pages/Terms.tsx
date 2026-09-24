import { useEffect, useState } from "react";
import {
  ArrowLeft, ArrowUp, AlertTriangle, BadgeCheck, Ban, Clock, CreditCard, ExternalLink,
  FileText, Gavel, Mail, MapPin, Phone, RefreshCw, ScrollText,
  ShieldCheck, ShoppingBasket, Tag, Truck, UserCheck, Copyright, Undo2, type LucideIcon,
} from "lucide-react";
import { assets } from "../assets/assets";
import { Link } from 'react-router-dom'

const SITE_URL = "https://curato-theta.vercel.app/";
const PRIVACY_URL = "/privacy"; // Update to your privacy policy route
const LAST_UPDATED = "September 24, 2026";
const EMAIL = "edith.connecthello@gmail.com";
const PHONE = "+91 8700000122";

type Block = { sub?: string; text?: string[]; list?: string[] };
type Section = { id: string; title: string; icon: LucideIcon; blocks: Block[] };

const sections: Section[] = [
  {
    id: "acceptance", title: "Acceptance of terms", icon: ScrollText,
    blocks: [{ text: [
      "These Terms of Service (“Terms”) govern your access to and use of Curato’s website, application, and related services (the “Service”). By creating an account, placing an order, or otherwise using the Service, you agree to be bound by these Terms and our Privacy Policy.",
      "If you do not agree with these Terms, please do not use the Service.",
    ] }],
  },
  {
    id: "eligibility", title: "Eligibility and your account", icon: UserCheck,
    blocks: [{
      text: ["To place orders you must be legally permitted to enter into a binding contract under applicable law. When you create an account, you agree to:"],
      list: ["Provide accurate, current, and complete information", "Keep your password and login details confidential", "Update your details when they change", "Notify us promptly of any unauthorized use of your account", "Take responsibility for activity that happens under your account"],
    }],
  },
  {
    id: "using-curato", title: "Using Curato", icon: ShoppingBasket,
    blocks: [{
      text: ["Curato lets you browse groceries, place orders, and have them delivered to your address. You agree not to:"],
      list: ["Use the Service for any unlawful or fraudulent purpose", "Provide false delivery, contact, or payment details", "Interfere with or disrupt the Service or its security", "Attempt to access accounts, systems, or data without permission", "Scrape, copy, or resell content or products from the Service", "Misuse promotions, coupons, or offers"],
    }],
  },
  {
    id: "orders", title: "Orders, availability and pricing", icon: Tag,
    blocks: [{ text: [
      "When you place an order, you make an offer to buy the items in your basket. An order is confirmed once we send you an order confirmation. We may decline or cancel an order if items are unavailable, if there is a pricing or listing error, or if we suspect fraud or misuse.",
      "Product availability, prices, and delivery charges may change without notice and are shown at checkout before you pay. Product images are for illustration, and packaging or weight may vary slightly.",
      "If an item is unavailable, we may offer a substitute or remove it from your order, and adjust the total accordingly.",
    ] }],
  },
  {
    id: "payments", title: "Payments", icon: CreditCard,
    blocks: [{ text: [
      "Payments are processed by third-party payment providers, whose own terms and privacy practices apply to your payment information. By paying, you confirm that you are authorized to use the selected payment method.",
      "If a payment fails or is reversed, we may cancel or hold your order until the payment is resolved.",
    ] }],
  },
  {
    id: "delivery", title: "Delivery", icon: Truck,
    blocks: [{
      text: ["Delivery is provided to serviceable locations, and delivery times shown are estimates rather than guarantees. To help us deliver successfully, please:"],
      list: ["Enter a complete and accurate delivery address", "Keep your phone reachable during the delivery window", "Share the location or access details needed to reach you", "Check items on receipt and report any issues promptly"],
    }, { text: [
      "We may share your name, phone number, and delivery address with delivery partners so your order can be completed. If delivery fails because of incorrect details or because you are unavailable, we may cancel the order and charges may apply.",
    ] }],
  },
  {
    id: "cancellations", title: "Cancellations, returns and refunds", icon: Undo2,
    blocks: [{ text: [
      "You may request cancellation before your order is dispatched, subject to its status at the time. Because groceries can be perishable, some items may not be eligible for return.",
      "If an item is missing, damaged, incorrect, or of unsatisfactory quality, contact us promptly with your order details. Approved refunds are returned to your original payment method or as otherwise communicated, and timing may depend on your payment provider.",
    ] }],
  },
  {
    id: "promotions", title: "Promotions and offers", icon: BadgeCheck,
    blocks: [{ text: [
      "Discounts, coupons, and special offers are subject to their own conditions, may be limited in time or quantity, and cannot be exchanged for cash unless stated. We may withdraw or modify offers at any time and may cancel benefits obtained through misuse or abuse.",
    ] }],
  },
  {
    id: "intellectual-property", title: "Intellectual property", icon: Copyright,
    blocks: [{ text: [
      "The Service, including its name, logo, design, text, graphics, and software, belongs to Curato or its licensors and is protected by applicable intellectual property laws.",
      "We grant you a limited, non-exclusive, non-transferable right to use the Service for your personal, non-commercial use. You may not copy, modify, distribute, or create derivative works from any part of the Service without our written permission.",
    ] }],
  },
  {
    id: "third-party", title: "Third-party links and services", icon: ExternalLink,
    blocks: [{ text: [
      "The Service may link to or rely on third-party websites, payment providers, and delivery partners. Curato is not responsible for the content, policies, or practices of third parties, and your use of them is at your own risk and subject to their terms.",
    ] }],
  },
  {
    id: "privacy", title: "Privacy", icon: ShieldCheck,
    blocks: [{ text: [
      "Your use of the Service is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.",
    ] }],
  },
  {
    id: "termination", title: "Suspension and termination", icon: Ban,
    blocks: [{ text: [
      "You may stop using the Service or request deletion of your account at any time. We may suspend or terminate your access, with or without notice, if you breach these Terms, misuse the Service, or if we are required to do so by law.",
      "Provisions that by their nature should survive termination, such as those on intellectual property, disclaimers, and liability, will continue to apply.",
    ] }],
  },
  {
    id: "disclaimers", title: "Disclaimers", icon: AlertTriangle,
    blocks: [{ text: [
      "The Service is provided on an “as is” and “as available” basis. To the extent permitted by law, Curato does not guarantee that the Service will be uninterrupted, error-free, or secure, or that product information, descriptions, or availability will always be complete or accurate.",
      "If you have allergies or dietary requirements, please check the product packaging and labels before consuming any item.",
    ] }],
  },
  {
    id: "liability", title: "Limitation of liability", icon: FileText,
    blocks: [{ text: [
      "To the maximum extent permitted by law, Curato and its team will not be liable for any indirect, incidental, special, or consequential losses arising from your use of the Service. Our total liability for any claim relating to an order will not exceed the amount you paid for that order.",
      "Nothing in these Terms limits any rights you have under applicable consumer protection laws that cannot be excluded.",
    ] }],
  },
  {
    id: "governing-law", title: "Governing law and disputes", icon: Gavel,
    blocks: [{ text: [
      "These Terms are governed by the laws of India. Subject to applicable law, the courts located in Chennai, Tamil Nadu will have jurisdiction over any dispute arising from these Terms or the Service. We encourage you to contact us first so we can try to resolve any concern informally.",
    ] }],
  },
  {
    id: "changes", title: "Changes to these terms", icon: RefreshCw,
    blocks: [{ text: [
      "We may update these Terms from time to time. When we make significant changes, we will update the “Last Updated” date and, where appropriate, provide additional notice. Continuing to use the Service after changes take effect means you accept the updated Terms.",
    ] }],
  },
];

export default function TermsOfService() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" }
    );
    [...sections.map((s) => s.id), "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  const navItems = [...sections.map((s) => ({ id: s.id, title: s.title })), { id: "contact", title: "Contact us" }];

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
            <ScrollText className="h-4 w-4" /> The ground rules for using Curato
          </div>
          <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Terms of Service
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CFE6D8] sm:text-lg">
            Please read these terms before you order. They explain your rights and responsibilities when you use Curato’s website, application, and delivery services.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2"><Clock className="h-4 w-4 text-[#F2B84B]" /> Last updated {LAST_UPDATED}</span>
            <a href={PRIVACY_URL} className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2 transition hover:bg-white/20">
              <ShieldCheck className="h-4 w-4 text-[#F2B84B]" /> Read our Privacy Policy
            </a>
          </div>
        </div>
      </section>

      {/* Body */}
      <div className="mx-auto max-w-6xl gap-12 px-5 py-10 lg:grid lg:grid-cols-[260px_1fr] lg:py-14">
        {/* Mobile nav */}
        <nav className="sticky top-[65px] z-20 -mx-5 mb-8 overflow-x-auto border-b border-[#16281E]/10 bg-[#F7FAF6] px-5 py-3 lg:hidden" aria-label="Sections">
          <div className="flex gap-2 whitespace-nowrap">
            {navItems.map((s) => (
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
              {navItems.map((s) => (
                <li key={s.id}>
                  <button onClick={() => go(s.id)}
                    className={`-ml-px block w-full border-l-2 py-1.5 pl-4 text-left text-sm transition ${active === s.id ? "border-[#1F6B4A] font-medium text-[#1F6B4A]" : "border-transparent text-[#16281E]/65 hover:text-[#16281E]"}`}>
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <main className="min-w-0">
          <p className="rounded-2xl border border-[#1F6B4A]/15 bg-[#E6F2EA] p-5 text-[15px] leading-relaxed text-[#16281E]/85">
            By using Curato, you agree to these Terms. If anything here is unclear, contact us before placing an order and we’ll be happy to help.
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
              Questions about these Terms, or need help with an order? Reach out and we will make reasonable efforts to respond within an appropriate period.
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
