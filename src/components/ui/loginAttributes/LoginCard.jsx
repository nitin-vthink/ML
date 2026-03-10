import { motion } from 'motion/react';

const LoginCard = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative"
        >
            <div className="bg-white border-2 border-black p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="mb-8">
                    <h2
                        className="text-5xl md:text-6xl leading-none tracking-tighter mb-3"
                        style={{ fontFamily: 'Archivo Black, sans-serif' }}
                    >
                        WELCOME
                        <br />
                        BACK
                    </h2>
                    <p
                        className="text-sm text-black/60 tracking-wide"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                        Continue your learning journey
                    </p>
                </div>

                <form className="space-y-6">
                    {/* Email Field */}
                    <div className="space-y-2">
                        <label
                            htmlFor="email"
                            className="block text-xs tracking-[0.2em] uppercase font-semibold"
                            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            // value={formData.email}
                            // onChange={handleInputChange}
                            className="w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-0 focus:border-black bg-white"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                            placeholder="your@email.com"
                            required
                        />
                    </div>

                    {/* Password Field */}
                    <div className="space-y-2">
                        <label
                            htmlFor="password"
                            className="block text-xs tracking-[0.2em] uppercase font-semibold"
                            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            // value={formData.password}
                            // onChange={handleInputChange}
                            className="w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-0 focus:border-black bg-white"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div className="flex justify-between items-center pt-2">
                        <a
                            href="#"
                            className="text-xs tracking-wide text-black/60 hover:text-black transition-colors underline"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                            Forgot password?
                        </a>
                    </div>

                    {/* Submit Button - Flashcard Style */}
                    <motion.button
                        type="submit"
                        className="w-full bg-black text-white border-2 border-black px-8 py-4 mt-6 relative overflow-hidden group"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <span className="relative z-10 text-sm font-bold tracking-[0.15em] uppercase">
                            Enter Platform
                        </span>
                        <motion.div
                            className="absolute inset-0 bg-black/90"
                            initial={{ x: '-100%' }}
                            whileHover={{ x: '100%' }}
                            transition={{ duration: 0.5 }}
                        />
                    </motion.button>
                </form>
            </div>

            {/* Decorative Corner Element */}
            <div className="absolute -top-4 -right-4 w-16 h-16 border-2 border-black bg-[#F4F1EA] z-[-1]" />
        </motion.div>
    )
}

export default LoginCard