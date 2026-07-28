import { useState, useRef } from "react";
import shuffle from "lodash.shuffle";
import Card from "./Card";

export default function GameContainer({ pokemon, currentScore, bestScore, mode, updateScore, decideOutcome }) {
    const nCards = mode === "easy" ? 6 : mode === "normal" ? 12 : 18;

    const [isFlipped, setIsFlipped] = useState(false);
    const [isLocked, setIsLocked] = useState(false);
    const [usedPokemonIds, setUsedPokemonIds] = useState(new Set());
    const [displayedPokemon, setDisplayedPokemon] = useState([...pokemon.slice(0, nCards)]);
    
    const cols = {
        6: 'grid-cols-3',
        12: 'grid-cols-6',
        18: 'grid-cols-9'
    };

    const applauseRef = useRef(new Audio('/audio/applause.mp3'));
    const wompRef = useRef(new Audio('/audio/womp.mp3'));
    
        
    const handleIteration = (pokemonId) => {
            if (isLocked) return
            setIsLocked(true);

            setIsFlipped(true);

            if(usedPokemonIds.has(pokemonId)) {
                decideOutcome('loss');
                wompRef.current.volume = 0.3
                wompRef.current.play().catch(error => console.log(error))
                return
            }
    
            updateScore()
            if(currentScore + 1 === nCards) {
                decideOutcome('win');
                applauseRef.current.volume = 0.3
                applauseRef.current.play().catch(error => console.log(error))
                return;
            }


            const prevUsedIds = new Set(usedPokemonIds)
            prevUsedIds.add(pokemonId)
    
            setUsedPokemonIds(prevUsedIds);
            
            const toBeRendered = []
            for (let pokemonId of prevUsedIds) {
                toBeRendered.push(pokemon.find(pokemon => pokemon.id === pokemonId))
            }
            for (let i = 0; i < nCards - prevUsedIds.size; i++) {
                let index = Math.floor(Math.random() *pokemon.length);
                while(prevUsedIds.has(pokemon[index].id) || toBeRendered.includes(pokemon[index])) {
                    index = Math.floor(Math.random() *pokemon.length);
                }
                toBeRendered.push(pokemon[index]);
            }
            
            setTimeout(() => {
                setDisplayedPokemon(shuffle(toBeRendered));
                setIsFlipped(false)
            }, 1000)
    
            setTimeout(() => {
                setIsLocked(false);
            }, 1800)
        };



    return (
        <div className="flex flex-col h-full">
            <div className="grid grid-cols-3 place-items-center items-end py-5 mb-5">
                <div className="w-80 text-slate-100 flex flex-col justify-center items-center">
                    <img src="/logo.png" alt="Pokemon Logo" />
                    <h1 className="text-lg tracking-widest">MEMORY GAME</h1>
                </div>
                <div className="bg-[#430c70] text-slate-100 font-bold shadow-md shadow-black text-xl tracking-widest rounded-xl p-5 ml-10 flex justify-between items-center gap-10">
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
                    displayedPokemon.map((pokemon, index) => {
                        return <Card
                            key={index}
                            id={pokemon.id}
                            spriteUrl={pokemon.imageUrl}
                            name={pokemon.name}
                            onClick={handleIteration}
                            isFlipped={isFlipped}
                            disabled={isLocked}
                        />
                    })
                }

            </div>
        </div>
    );
}
