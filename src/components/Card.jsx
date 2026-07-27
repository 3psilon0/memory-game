import { useState, useEffect, useRef } from "react";
import Tilt from "react-parallax-tilt";
import { motion } from "motion/react";

export default function Card({ id, spriteUrl, name, onClick, isFlipped, disabled }) {
    const [glareOpacity, setGlareOpacity] = useState(0.4);

    const pokemonCryRef = useRef(new Audio(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`))

    useEffect(() => {
        pokemonCryRef.current = new Audio(`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${id}.ogg`);
    }, [id])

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
                    if(disabled) return

                    pokemonCryRef.current.volume = 0.1;
                    pokemonCryRef.current.play().catch(err => console.log(err));
                    onClick(id);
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