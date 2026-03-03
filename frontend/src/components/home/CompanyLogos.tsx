export default function CompanyLogos() {
    return (
        <section className="bg-white border-t border-light-border py-12">
            <div className="container-main">
                <p className="text-sm text-dark-subtle mb-8">
                    Companies we helped grow
                </p>
                <div className="flex flex-wrap items-center justify-between gap-8">

                    {/* Vodafone */}
                    <div className="flex items-center gap-2 opacity-40 hover:opacity-70 transition-opacity">
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                            <circle cx="14" cy="14" r="14" fill="#E60000" />
                            <path d="M14 7a7 7 0 100 14A7 7 0 0014 7zm0 11a4 4 0 110-8 4 4 0 010 8z" fill="white" />
                        </svg>
                        <span className="text-[17px] font-semibold text-dark-text tracking-tight">vodafone</span>
                    </div>

                    {/* Intel */}
                    <div className="opacity-40 hover:opacity-70 transition-opacity">
                        <svg viewBox="0 0 72 30" width="72" height="30" fill="none">
                            <text x="0" y="24" fontSize="26" fontWeight="700" fontFamily="Inter, sans-serif" fill="#0071C5" letterSpacing="-0.5">intel</text>
                            <circle cx="67" cy="8" r="3.5" fill="#0071C5" />
                        </svg>
                    </div>

                    {/* Tesla */}
                    <div className="opacity-40 hover:opacity-70 transition-opacity">
                        <svg viewBox="0 0 80 28" width="80" height="28" fill="none">
                            <text x="0" y="22" fontSize="20" fontWeight="700" fontFamily="Inter, sans-serif" fill="#171A20" letterSpacing="3">TESLA</text>
                        </svg>
                    </div>

                    {/* AMD */}
                    <div className="opacity-40 hover:opacity-70 transition-opacity flex items-center gap-0.5">
                        <svg viewBox="0 0 64 28" width="64" height="28" fill="none">
                            <text x="0" y="22" fontSize="22" fontWeight="800" fontFamily="Inter, sans-serif" fill="#1B1B1B" letterSpacing="0">AMD</text>
                        </svg>
                        {/* AMD arrow */}
                        <svg width="14" height="18" viewBox="0 0 14 18" fill="none">
                            <path d="M7 14V4M7 4L3 8M7 4L11 8" stroke="#1B1B1B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>

                    {/* Talkit */}
                    <div className="opacity-40 hover:opacity-70 transition-opacity">
                        <svg viewBox="0 0 68 28" width="68" height="28" fill="none">
                            <text x="0" y="22" fontSize="22" fontWeight="600" fontFamily="Inter, sans-serif" fill="#1B1B1B">Talkit</text>
                        </svg>
                    </div>

                </div>
            </div>
        </section>
    )
}
