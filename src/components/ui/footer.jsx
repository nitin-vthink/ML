const Footer = () => {
    return (
        <footer className="mt-32 border-t-2 border-black pt-8">
            <div className="flex justify-between items-center">
                <p
                    className="text-xs tracking-[0.15em] text-black/60 uppercase"
                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                >
                    © 2026 MicroLearn Platform
                </p>
                <div className="flex gap-6">
                    <a
                        href="#"
                        className="text-xs tracking-[0.15em] text-black/60 hover:text-black uppercase transition-colors"
                        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                    >
                        Privacy
                    </a>
                    <a
                        href="#"
                        className="text-xs tracking-[0.15em] text-black/60 hover:text-black uppercase transition-colors"
                        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                    >
                        Terms
                    </a>
                    <a
                        href="#"
                        className="text-xs tracking-[0.15em] text-black/60 hover:text-black uppercase transition-colors"
                        style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                    >
                        Contact
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer