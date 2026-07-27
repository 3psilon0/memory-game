import { useState } from "react";
import Card from "./Card";

export default function GameContainer({ pokemon, currentScore, bestScore, mode, updateScore, decideOutcome }) {
    const [isFlipped, setIsFlipped] = useState(false);
    const [isLocked, setIsLocked] = useState(false);

    const nCards = mode === "easy" ? 6 : mode === "normal" ? 12 : 18;
    const cols = {
        6: 'grid-cols-3',
        12: 'grid-cols-6',
        18: 'grid-cols-9'
    };

    const rendercards = () => {
        const cards = []
        for(let i = 0; i < nCards; i++) {
            cards.push(<Card
                key={i}
                id={pokemon[i].id}
                spriteUrl={pokemon[i].imageUrl}
                name={pokemon[i].name}
                onClick={handleIteration}
                isFlipped={isFlipped}
                disabled={isLocked}
            />)
        }
        return cards;
    }

    const handleIteration = () => {
        if (isLocked) return

        setIsLocked(true);
        setIsFlipped(true);

        setTimeout(() => {
            setIsFlipped(false)
        }, 1000)

        setTimeout(() => {
            setIsLocked(false);
        }, 1800)
    };

    return (
        <div className="flex flex-col h-full">
            <div className="grid grid-cols-3 place-items-center items-center py-5">
                <div className="w-80 text-slate-100 flex flex-col justify-center items-center">
                    <img src="/logo.png" alt="Pokemon Logo" />
                    <h1 className="text-lg tracking-widest">MEMORY GAME</h1>
                </div>
                <div className="bg-[#430c70] text-slate-100 font-bold shadow-md shadow-black text-xl tracking-widest rounded-xl p-5 flex justify-between items-center gap-10">
                    <div className="flex flex-col justify-center items-center">
                        <h1>Score</h1>
                        <h1 className="text-2xl">
                            {currentScore} / {nCards}
                        </h1>
                    </div>
                    <div className="text-lg flex flex-col justify-center items-center">
                        <h1>🎖️Best Score🎖️</h1>
                        <h1>
                            {bestScore}
                        </h1>
                    </div>
                </div>
            </div>

            <div
                className={`bg-[#1B112F] shadow-xl shadow-black rounded-xl grid grid-rows-2 ${cols[nCards]} place-items-center items-center gap-8 mt-5 mx-15 p-8 h-full`}
            >
                {
                    rendercards()
                }

            </div>
        </div>
    );
}
