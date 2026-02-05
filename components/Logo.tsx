
import React from 'react';

interface LogoProps {
    className?: string;
    size?: number;
    withText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 48, withText = false }) => {
    return (
        <div className={`flex items-center gap-4 ${className}`}>
            <div
                className="relative group transition-all duration-500 hover:scale-110 active:scale-95"
                style={{ width: size, height: size }}
            >
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-indigo-500/20 rounded-[1.25rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

                {/* Background Layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-[1.25rem] shadow-2xl shadow-indigo-500/20 transform -rotate-6 group-hover:rotate-0 transition-transform duration-500"></div>

                {/* Main Logo Body */}
                <div className="absolute inset-0 bg-slate-900 rounded-[1.1rem] m-[2px] flex items-center justify-center overflow-hidden border border-white/10">
                    {/* Decorative Mesh Background */}
                    <div className="absolute inset-0 opacity-20 pointer-events-none">
                        <svg width="100%" height="100%" viewBox="0 0 100 100">
                            <pattern id="pattern-logo" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
                                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
                            </pattern>
                            <rect width="100%" height="100%" fill="url(#pattern-logo)" />
                        </svg>
                    </div>

                    {/* Upward Trend SVG */}
                    <svg
                        viewBox="0 0 24 24"
                        className="w-8 h-8 text-white relative z-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M22 7l-8.5 8.5-5-5L2 17" />
                        <polyline points="16 7 22 7 22 13" />
                    </svg>

                    {/* Glass Reflection Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent pointer-events-none"></div>
                </div>

                {/* Floating Accent Ring */}
                <div className="absolute -inset-1 border border-white/5 rounded-[1.4rem] opacity-50 group-hover:scale-110 transition-transform duration-700"></div>
            </div>

            {withText && (
                <h1 className="text-2xl font-black tracking-tighter text-white flex items-center">
                    <span className="gradient-text">FinTrack</span>
                    <span className="text-indigo-500 ml-1">PRO</span>
                </h1>
            )}
        </div>
    );
};

export default Logo;
