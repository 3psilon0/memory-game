import { useEffect, useState, useRef } from "react";
import LoadingScreen from "./components/LoadingScreen";
import AudioButton from "./components/AudioButton";
import MainMenu from "./components/MainMenu";
import GameContainer from "./components/GameContainer";
import OutcomeModal from "./components/OutcomeModal";
import getPokemon from "./scripts/utils/getPokemon";
import { preloadAudio, preloadImage } from "./scripts/utils/preloadAssets";

function App() {
    const bgmRef = useRef(null);

    const [gameId, setGameId] = useState(0);

    const [game, setGame] = useState({
        mode: null,
        outcome: null,
        isRunning: false,
    });

    const [score, setScore] = useState({
        current: 0,
        best: localStorage.bestScore ? parseInt(localStorage.bestScore, 10) : 0,
    });

    const [isLoading, setIsLoading] = useState(true);
    const [pokemonPool, setPokemonPool] = useState([]);

    // Preloads assets and sets pokemon data
    useEffect(() => {
        const initialize = async () => {
            const [bgm, ,] = await Promise.all([
                preloadAudio("/audio/bgm.mp3"),
                preloadImage("/bg/bg.jpg"),
                preloadImage("/logo.png"),
                preloadImage("/card-back.png"),
            ]);
            const apiResponse = await fetch("https://pokeapi.co/api/v2/type/ghost").then((res) =>
                res.json(),
            );

            bgmRef.current = bgm;
            setPokemonPool(getPokemon(apiResponse.pokemon));
            setIsLoading(false);
        };

        initialize();
    }, []);

    const startNewGame = (mode) => {
        setGameId((prev) => prev + 1);

        setGame({
            mode: mode,
            outcome: null,
            isRunning: true,
        });
        setScore((prev) => {
            return {
                ...prev,
                current: 0,
            };
        });
    };

    const resetGame = () => {
        setGameId((prev) => prev + 1);

        setGame({
            mode: null,
            outcome: null,
            isRunning: false,
        });
        setScore((prev) => {
            return {
                ...prev,
                current: 0,
            };
        });
    };

    const updateScore = () => {
        setScore((prev) => {
            return {
                ...prev,
                current: prev.current + 1,
            };
        });
        if(score.current > score.best) {
          localStorage.setItem("bestScore", score.best.toString())
          setScore(prev => {
            return {
              ...prev,
              best: score.current
            }
          })
        }
    };

    const decideOutcome = (outcome) => {
      setGame(prev => {
        return {
          ...prev,
          outcome: outcome
        }
      })
    }

    const renderGame = () => {
        if (!game.isRunning) {
            return <MainMenu startGame={(selectedMode) => startNewGame(selectedMode)} />;
        } else {
            return (
                <>
                    <GameContainer
                        key={gameId}
                        pokemon={pokemonPool}
                        currentScore={score.current}
                        bestScore={score.best}
                        mode={game.mode}
                        updateScore={updateScore}
                        decideOutcome={decideOutcome}
                    />
                    {game.outcome !== null ? (
                        <OutcomeModal
                            outcome={game.outcome}
                            score={score.current}
                            bestScore={score.best}
                            onPlayAgain={() => startNewGame(game.mode)}
                            onMainMenu={resetGame}
                        />
                    ) : (
                        ""
                    )}
                </>
            );
        }
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    return (
        <div className="h-lvh flex flex-col justify-between items-center">
            {renderGame()}

            <footer className="w-lvw flex justify-end items-center">
                <AudioButton bgmRef={bgmRef} />
            </footer>
        </div>
    );
}

export default App;
