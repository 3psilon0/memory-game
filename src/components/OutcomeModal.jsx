import { motion } from "motion/react";
import Confetti from "react-confetti-boom";

export default function OutcomeModal({ outcome , score, bestScore, onPlayAgain, onMainMenu }) {
    return (
        <>
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs"
            />

            {/* Modal */}
            <motion.div
                initial={{
                    opacity: 0,
                    scale: 0.8,
                    y: 40,
                }}
                animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                }}
                transition={{
                    duration: 0.5,
                    ease: "easeOut"
                }}
                className="fixed inset-0 z-50 flex items-center justify-center"
            >
                {outcome === 'win' ? <Confetti mode="fall" /> : ""}
                <div
                    className="
                    relative
                    w-175
                    rounded-3xl
                    bg-[#120A20]
                    overflow-hidden
                    shadow-[0_0_40px_rgba(147,51,234,0.35)]
                "
                >
                    {/* Purple glow */}
                    <div
                        className="
                        absolute
                        inset-0
                        bg-radial
                        from-violet-700/40
                        via-transparent
                        to-transparent
                        pointer-events-none
                    "
                    />

                    <div className="relative p-10 text-center text-white">
                        <h1
                            className={`
                            text-7xl
                            font-black
                            ${outcome === 'win' ? "text-green-700" : "text-red-800"}
                        `}
                        >
                            {outcome === 'win' ? "YOU WIN!" : "GAME OVER"}
                        </h1>

                        <p className="tracking-[0.2em] text-xl text-slate-300 mt-8">
                            {outcome === "win" ? "ALL GHOST POKÉMON CAUGHT!" : "BETTER LUCK NEXT TIME"}
                        </p>

                        {/* Stats */}
                        <div
                            className="
                            mt-8
                            rounded-2xl
                            bg-white/5
                            p-6
                            flex
                            justify-around
                        "
                        >
                            <div>
                                <p className="text-2xl text-slate-300">Score</p>

                                <p className="text-xl font-bold text-yellow-300">{score}</p>
                            </div>

                            <div>
                                <p className="text-2xl text-slate-300">Best Score</p>

                                <p className="text-xl font-bold text-yellow-300">{bestScore}</p>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="mt-10 flex justify-center gap-8">
                            <button
                                onClick={onPlayAgain}
                                className="
                                rounded-xl
                                bg-violet-700
                                px-10
                                py-4
                                text-xl
                                font-bold
                                transition
                                hover:scale-105
                                hover:bg-violet-600
                                cursor-pointer
                            "
                            >
                                Play Again
                            </button>

                            <button
                                onClick={onMainMenu}
                                className="
                                rounded-xl
                                border
                                border-violet-700
                                bg-[#1B112F]
                                px-10
                                py-4
                                text-xl
                                font-bold
                                transition
                                hover:scale-105
                                hover:bg-[#281742]
                                cursor-pointer
                            "
                            >
                                Main Menu
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
}
