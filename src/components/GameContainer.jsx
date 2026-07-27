import { useState, useEffect, useRef } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "motion/react";

function Card({ id, spriteUrl, name, onClick, isFlipped }) {
    const [glareOpacity, setGlareOpacity] = useState(0.4);

    const pokemonCryRef = useRef(new Audio(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`))
    console.log(pokemonCryRef.current.src)

    useEffect(() => {
        let timer;
        if (isFlipped) {
            timer = setTimeout(() => {
                setGlareOpacity(0);
            }, 0);
        } else {
            timer = setTimeout(() => {
                setGlareOpacity(0.4);
            }, 600);
        }

        return () => {
            clearTimeout(timer);
        };
    }, [isFlipped]);

    return (
        <div className="aspect-5/7 w-42">
            <Tilt
                tiltMaxAngleX={28}
                tiltMaxAngleY={32}
                glareEnable={true}
                glareMaxOpacity={glareOpacity}
                glareColor="#ffffff"
                glarePosition="all"
                glareBorderRadius="16px"
                perspective={1000}
            >
                <div className="text-slate-100 aspect-5/7 w-42 cursor-pointer" onClick={() => {
                    pokemonCryRef.current.volume = 0.1;
                    pokemonCryRef.current.play().catch(err => console.log(err));
                    onClick();
                }}>
                    <motion.div
                        className="w-full h-full relative transform-3d"
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                    >
                        {/* Front */}
                        <div className="absolute inset-0 bg-[#430c70] py-6 rounded-2xl flex flex-col justify-around items-center shadow-lg shadow-black backface-hidden">
                            <img className="h-30 w-30" src={spriteUrl} alt="Pokemon Sprite" />
                            <h1 className="text-lg tracking-wider text-center px-2">{name}</h1>
                        </div>

                        {/* Back */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180">
                            <div className="absolute inset-0 bg-slate-950/30"></div>
                            <img src="/card-back.png" alt="Pokemon card back side" />
                        </div>
                    </motion.div>
                </div>
            </Tilt>
        </div>
    );
}

export default function GameContainer({ pokemon, currentScore, bestScore, mode, updateScore, decideOutcome }) {
    const [isFlipped, setIsFlipped] = useState(false);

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
                id={pokemon[i].id}
                spriteUrl={pokemon[i].imageUrl}
                name={pokemon[i].name}
                onClick={handleIteration}
                isFlipped={isFlipped}
            />)
        }
        return cards;
    }

    const handleIteration = () => {
        setIsFlipped(!isFlipped);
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
