import { useState } from "react";
import { motion, AnimatePresence } from 'motion/react';

import TextOverlay from "../../components/ui/textOverlay"
import LoginCard from "../../components/ui/loginAttributes/LoginCard";
import Header from "../../components/ui/header";
import Footer from "../../components/ui/footer";
import SignupCard from "../../components/ui/loginAttributes/SignupCard";

const LoginPage = () => {


    const [activeView, setActiveView] = useState('login');

    return (
        <div className="min-h-screen bg-[#F4F1EA] relative overflow-hidden">
            <TextOverlay content="Learn" position="top-left" />
            <TextOverlay content="Micro" position="bottom-right" />
            {/* Main Layout - Asymmetrical Grid */}
            <div className="relative z-10 min-h-screen px-8 py-12 md:px-16 lg:px-24">
                <Header activeView={activeView} setActiveView={setActiveView} type="auth" />
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                    {/* Left Column - Editorial Content */}
                    <div className="lg:col-span-5 space-y-8">
                        <div>
                            <h2
                                className="text-[72px] md:text-[96px] leading-[0.85] tracking-tighter mb-8"
                                style={{ fontFamily: 'Archivo Black, sans-serif' }}
                            >
                                KNOWLEDGE
                                <br />
                                IN BITE-
                                <br />
                                SIZED
                                <br />
                                PIECES
                            </h2>

                            <div className="border-t-2 border-black pt-6 max-w-md">
                                <p
                                    className="text-base leading-relaxed text-black/80"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    A new approach to learning. Digest complex topics through carefully
                                    curated micro-lessons. Each session designed to fit your rhythm.
                                </p>
                            </div>
                        </div>

                        {/* Info Cards - Like Magazine Pull Quotes */}
                        <div className="space-y-4 max-w-md">
                            <div className="border-2 border-black bg-white p-6">
                                <p
                                    className="text-xs tracking-[0.2em] text-black/60 uppercase mb-2"
                                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                                >
                                    FEATURE 01
                                </p>
                                <h3
                                    className="text-2xl font-bold mb-2"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    5-Minute Sessions
                                </h3>
                                <p
                                    className="text-sm leading-relaxed text-black/70"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Scientifically optimized learning intervals that maximize retention.
                                </p>
                            </div>

                            <div className="border-2 border-black bg-white p-6 ml-8">
                                <p
                                    className="text-xs tracking-[0.2em] text-black/60 uppercase mb-2"
                                    style={{ fontFamily: 'IBM Plex Mono, monospace' }}
                                >
                                    FEATURE 02
                                </p>
                                <h3
                                    className="text-2xl font-bold mb-2"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Expert Curated
                                </h3>
                                <p
                                    className="text-sm leading-relaxed text-black/70"
                                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                                >
                                    Content crafted by industry leaders and academic experts.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Form Flashcards */}
                    <div className="lg:col-span-7 lg:col-start-7 flex items-start justify-end">
                        <div className="w-full max-w-xl">
                            <AnimatePresence mode="wait">
                                {activeView === 'login' ? (
                                    <LoginCard
                                        key="login"
                                    // formData={formData}
                                    // handleInputChange={handleInputChange}
                                    // handleSubmit={handleSubmit}
                                    />
                                ) : (
                                    <SignupCard
                                        key="signup"
                                    // formData={formData}
                                    // handleInputChange={handleInputChange}
                                    // handleSubmit={handleSubmit}
                                    />
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        </div>
    )
}

export default LoginPage