"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            {/* Primary orb */}
            <motion.div
                className="absolute w-[500px] h-[500px] rounded-full opacity-20 dark:opacity-10"
                style={{
                    background:
                        "radial-gradient(circle, rgba(6,196,167,0.4) 0%, rgba(6,196,167,0) 70%)",
                    top: "10%",
                    left: "15%",
                }}
                animate={{
                    x: [0, 50, -30, 0],
                    y: [0, -40, 30, 0],
                    scale: [1, 1.1, 0.95, 1],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Secondary orb */}
            <motion.div
                className="absolute w-[400px] h-[400px] rounded-full opacity-15 dark:opacity-[0.07]"
                style={{
                    background:
                        "radial-gradient(circle, rgba(1,158,138,0.3) 0%, rgba(1,158,138,0) 70%)",
                    top: "50%",
                    right: "10%",
                }}
                animate={{
                    x: [0, -40, 20, 0],
                    y: [0, 30, -50, 0],
                    scale: [1, 0.9, 1.1, 1],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Tertiary orb */}
            <motion.div
                className="absolute w-[300px] h-[300px] rounded-full opacity-10 dark:opacity-[0.05]"
                style={{
                    background:
                        "radial-gradient(circle, rgba(6,126,112,0.35) 0%, rgba(6,126,112,0) 70%)",
                    bottom: "10%",
                    left: "40%",
                }}
                animate={{
                    x: [0, 30, -20, 0],
                    y: [0, -20, 40, 0],
                    scale: [1, 1.05, 0.95, 1],
                }}
                transition={{
                    duration: 22,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />

            {/* Grid pattern overlay */}
            <div
                className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
                style={{
                    backgroundImage: `linear-gradient(rgba(6,196,167,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6,196,167,0.5) 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                }}
            />
        </div>
    );
}
