import { motion } from 'motion/react';
import StampButton from '../StampButton';

const SignupCard = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="relative"
        >
            {/* Flashcard Container */}
            <div className="bg-white border-2 border-black p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="mb-8">
                    <h2
                        className="text-5xl md:text-6xl leading-none tracking-tighter mb-3"
                        style={{ fontFamily: 'Archivo Black, sans-serif' }}
                    >
                        START
                        <br />
                        LEARNING
                    </h2>
                    <p
                        className="text-sm text-black/60 tracking-wide"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                        Join thousands of micro-learners
                    </p>
                </div>

                <form className="space-y-6">
                    {/* Name Field */}
                    <div className="space-y-2">
                        <label
                            htmlFor="name"
                            className="block text-xs tracking-[0.2em] uppercase font-semibold"
                            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                        >
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            // value={formData.name}
                            // onChange={handleInputChange}
                            className="w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-0 focus:border-black bg-white"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                            placeholder="Jane Doe"
                            required
                        />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                        <label
                            htmlFor="signup-email"
                            className="block text-xs tracking-[0.2em] uppercase font-semibold"
                            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            id="signup-email"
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
                            htmlFor="signup-password"
                            className="block text-xs tracking-[0.2em] uppercase font-semibold"
                            style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="signup-password"
                            name="password"
                            // value={formData.password}
                            // onChange={handleInputChange}
                            className="w-full border-2 border-black px-4 py-3 focus:outline-none focus:ring-0 focus:border-black bg-white"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <div className="pt-2">
                        <p
                            className="text-xs leading-relaxed text-black/60"
                            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                            By signing up, you agree to our{' '}
                            <a href="#" className="underline hover:text-black transition-colors">
                                Terms
                            </a>{' '}
                            and{' '}
                            <a href="#" className="underline hover:text-black transition-colors">
                                Privacy Policy
                            </a>
                        </p>
                    </div>

                    {/* Submit Button - Stamp/Ticket Style */}
                    <div className="mt-6">
                        <StampButton />
                    </div>
                </form>
            </div>

            {/* Decorative Corner Element */}
            <div className="absolute -bottom-4 -left-4 w-20 h-20 border-2 border-black bg-[#F4F1EA] z-[-1]" />
        </motion.div>
    )
}

export default SignupCard
