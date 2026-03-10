const Header = ({ activeView, setActiveView, type }) => {

    return (
        <>
            if (type === "auth") {
                <header className="mb-20 flex justify-between items-start">
                    <div>
                        <div
                            className="inline-block px-6 py-3 bg-black text-white border-2 border-black mb-4"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                            <span className="text-sm tracking-[0.2em] font-semibold">MICRO·LEARN</span>
                        </div>
                        <div className="ml-2">
                            <p
                                className="text-xs tracking-[0.15em] text-black/60 uppercase"
                                style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                            >
                                Issue No. 001 — March 2026
                            </p>
                        </div>
                    </div>

                    {/* View Switcher */}
                    <div className="flex gap-4">
                        <button
                            onClick={() => setActiveView('login')}
                            className={`px-6 py-3 border-2 border-black transition-all ${activeView === 'login'
                                ? 'bg-black text-white'
                                : 'bg-transparent text-black hover:bg-black/5'
                                }`}
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                            <span className="text-sm font-semibold tracking-wide">LOG IN</span>
                        </button>
                        <button
                            onClick={() => setActiveView('signup')}
                            className={`px-6 py-3 border-2 border-black transition-all ${activeView === 'signup'
                                ? 'bg-black text-white'
                                : 'bg-transparent text-black hover:bg-black/5'
                                }`}
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                            <span className="text-sm font-semibold tracking-wide">SIGN UP</span>
                        </button>
                    </div>
                </header>
            }
        </>
    )
}

export default Header   
