import { useEffect, useState, useRef } from 'react'
import LoadingScreen from './components/LoadingScreen';
import AudioButton from './components/AudioButton';
import MainMenu from './components/MainMenu'
import GameContainer from './components/GameContainer';
import OutcomeModal from './components/OutcomeModal';
import getPokemon from './scripts/utils/getPokemon';
import { preloadAudio, preloadImage } from './scripts/utils/preloadAssets';


function App() {

  const bgmRef = useRef(null);

  const [game, setGame] = useState({
    mode: '',
    outcome: '',
    isRunning: false
  });

  const [score, setScore] = useState({
    current: 0,
    best: 0
  })

  const [isLoading, setIsLoading] = useState(true);
  const [pokemonPool, setPokemonPool] = useState([]);

  // Preloads assets and sets pokemon data
  useEffect(() => {

    const initialize = async () => {

      const [bgm, , ] = await Promise.all([
        preloadAudio('/audio/bgm.mp3'),
        preloadImage('/bg/bg.jpg'),
        preloadImage('/logo.png'),
        preloadImage('/card-back.png')
      ]
      )
      const apiResponse = await fetch("https://pokeapi.co/api/v2/type/ghost").then(res => res.json());

      bgmRef.current = bgm;
      setPokemonPool(getPokemon(apiResponse.pokemon));
      setIsLoading(false);
    }

    initialize();

  }, [])

  const renderGame = () => {
    if(!game.isRunning) {
      return <MainMenu startGame={(selectedMode) => {
        setGame((prev) => {
          return {...prev, mode: selectedMode, isRunning: true}
        })
      }} />
    }
    else {
      return (
        <>
          <GameContainer
            pokemon={pokemonPool}
            currentScore={score.current}
            bestScore={score.best}
            mode={game.mode}

          />
          {/* <OutcomeModal /> */}
        </>
      )
    }
  }


  if(isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className='h-lvh flex flex-col justify-between items-center'>

      {renderGame()}

      <footer className='w-lvw flex justify-end items-center'>
        <AudioButton bgmRef={ bgmRef } />
      </footer>

    </ div>
  );

}

export default App
