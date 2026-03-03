import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Footer() {
    const [email, setEmail] = useState('')

    return (
        <footer className="bg-footer text-white">
            <div className="container-main pt-16 pb-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <span className="flex items-center justify-center w-9 h-9 bg-primary rounded-lg">
                                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                                </svg>
                            </span>
                            <span className="text-xl font-bold">QuickHire</span>
                        </Link>
                        <p className="text-sm text-white/60 leading-relaxed">
                            Great platform for job seekers who are searching for new career heights and passionate about what they do.
                        </p>
                    </div>

                    {/* About */}
                    <div>
                        <h4 className="text-sm font-bold mb-4 tracking-wide">About</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            {['Companies', 'Pricing', 'Terms', 'Advice', 'Privacy Policy'].map(item => (
                                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-sm font-bold mb-4 tracking-wide">Resources</h4>
                        <ul className="space-y-3 text-sm text-white/60">
                            {['Help Docs', 'Guide', 'Updates', 'Contact Us'].map(item => (
                                <li key={item}><a href="#" className="hover:text-white transition-colors">{item}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-sm font-bold mb-1">Get job notifications</h4>
                        <p className="text-sm text-white/60 mb-4">The latest job news, articles, sent to your inbox weekly.</p>
                        <div className="flex gap-2">
                            <input
                                type="email"
                                placeholder="Email Address"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                className="flex-1 min-w-0 px-4 py-2.5 text-sm text-dark-text bg-white rounded focus:outline-none"
                            />
                            <button className="bg-primary hover:bg-primary-600 text-white text-sm font-semibold px-4 py-2.5 rounded whitespace-nowrap transition-colors">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-white/40">
                        &copy; {new Date().getFullYear()} QuickHire. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4">
                        {/* Social icons */}
                        {[
                            { label: 'Facebook', path: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
                            { label: 'Twitter', path: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
                            { label: 'LinkedIn', path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z' },
                        ].map(({ label, path }) => (
                            <a key={label} href="#" aria-label={label} className="text-white/40 hover:text-white/80 transition-colors">
                                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
                                </svg>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    )
}
