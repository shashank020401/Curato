import { Link } from "react-router-dom"
import { assets, footerData, type FooterLink } from "../assets/assets"


const Footer = () => {

    return (

        <footer className="bg-app-green text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

                {/* Top */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

                    {/* Brand */}
                    <div >
                        <Link to='/' className="flex items-center gap-2 mb-4">
                            <img src={assets.footerlogo} alt='Logo' className='w-40 h-auto object-contain' />
                        </Link>

                        <p className="text-sm text-white/70 mb-4">{footerData.brand.description}</p>

                        <div className="flex gap-3">
                            {footerData.brand.socials.map((social, i) => (
                                <a href={social.link} key={i} className="size-9 rounded-lg bg-white/10 flex-center hover:bg-white/20"><social.icon className="size-5" /></a>
                            ))}
                        </div>

                    </div>

                    {/* Dynamic Sections */}
                    {footerData.sections.map((section, i) => (
                        <div key={i}>
                            <h3 className="text-sm font-semibold uppercase mb-4">{section.title}</h3>
                            <ul className="space-y-2.5">
                                {section.links.map((link: FooterLink, i) => {
                                    const externalLink = link as { label: string; href: string };

                                    return (
                                        <li key={i}>
                                            {"to" in link ? (
                                                <Link to={link.to} className="text-sm text-white/70 hover:text-white">
                                                    {link.label}
                                                </Link>
                                            ) : (
                                                <a href={externalLink.href} className="text-sm text-white/70 hover:text-white">{externalLink.label}</a>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase mb-4">Connect With Us</h3>
                        <ul className="space-y-3">
                            {footerData.contact.map((item, i) => {
                                const Icon = item.icon
                                const content = item.href ? (
                                    <a href={item.href} className="text-sm text-white/70 hover:text-white">
                                        {item.text}
                                    </a>
                                ) : (
                                    <span className="text-sm text-white/70">{item.text}</span>
                                )

                                return (
                                    <li key={i} className="flex items-start gap-3 text-sm text-white/70">
                                        <Icon className="size-4 mt-0.5 text-white shrink-0" />
                                        {content}
                                    </li>
                                )
                            })}
                        </ul>
                    </div>

                </div>

                {/* Bottom */}
                <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-white">{footerData.bottom.copyright}</p>
                    <div className="flex gap-4 flex-wrap justify-center">
                        {footerData.bottom.links.map((link: FooterLink, i) => {
                            const externalLink = link as { label: string; href: string };

                            return "to" in link ? (
                                <Link key={i} to={link.to} className="text-xs text-white/50 hover:text-white/70">{link.label}</Link>
                            ) : (
                                <a key={i} href={externalLink.href} className="text-xs text-white/50 hover:text-white/70">{externalLink.label}</a>
                            );
                        })}
                    </div>
                </div>

            </div>
        </footer>

    )

}

export default Footer