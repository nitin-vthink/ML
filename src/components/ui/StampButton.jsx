import { motion } from 'motion/react';
import { useState } from 'react';

const StampButton = () => {

    const [isPressed, setIsPressed] = useState(false);

    return (
        <motion.button
            type="submit"
            className="w-full relative overflow-hidden"
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            onMouseLeave={() => setIsPressed(false)}
            whileTap={{ scale: 0.98 }}
        >
            {/* Perforated Ticket Edge Effect */}
            <div className="relative bg-black text-white border-2 border-black px-8 py-5">
                {/* Top Perforations */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#F4F1EA] flex">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div
                            key={`top-${i}`}
                            className="flex-1 border-l border-black first:border-l-0"
                        />
                    ))}
                </div>

                {/* Bottom Perforations */}
                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F4F1EA] flex">
                    {Array.from({ length: 40 }).map((_, i) => (
                        <div
                            key={`bottom-${i}`}
                            className="flex-1 border-l border-black first:border-l-0"
                        />
                    ))}
                </div>

                {/* Stamp Effect Overlay */}
                <motion.div
                    className="absolute inset-0 bg-[#DC143C]"
                    initial={{ scale: 0, rotate: -12 }}
                    animate={isPressed ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -12 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                />

                <span
                    className="relative z-10 text-sm font-bold tracking-[0.2em] uppercase block"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                >
                    {isPressed ? '✓ Stamped' : 'Claim Your Spot'}
                </span>
            </div>

            {/* Stamp Corner Badge */}
            <motion.div
                className="absolute -top-3 -right-3 w-12 h-12 bg-[#DC143C] border-2 border-black flex items-center justify-center"
                style={{
                    clipPath: 'polygon(0% 0%, 100% 0%, 100% 70%, 50% 100%, 0% 70%)',
                    fontFamily: 'Archivo Black, sans-serif'
                }}
                animate={isPressed ? { scale: 1.2, rotate: 15 } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.2 }}
            >
                <span className="text-white text-xs">★</span>
            </motion.div>
        </motion.button>
    )
}

export default StampButton