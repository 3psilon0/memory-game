import { useEffect, useState, useRef } from 'react'
import LoadingScreen from './components/LoadingScreen';
import AudioButton from './components/AudioButton';
import MainMenu from './components/MainMenu'
import getPokemon from './scripts/utils/getPokemon';
import { preloadAudio, preloadImage } from './scripts/utils/preloadAssets';
import './index.css'


function App() {

  const bgmRef = useRef(null);

  const [score, setScore] = useState({
    current: 0,
    best: 0
  });

  const [isLoading, setIsLoading] = useState(true);
  const [gameState, setGameState] = useState({
    
  });
  const [pokemonPool, setPokemonPool] = useState([]);

  useEffect(() => {

    const initialize = async () => {

      const [bgm, _, ] = await Promise.all([
        preloadAudio('/audio/bgm.mp3'),
        preloadImage('/bg/bg.jpg'),
        preloadImage('/logo.png')
      ]
      )
      // const apiResponse = await fetch("https://pokeapi.co/api/v2/type/ghost").then(res => res.json())

      bgmRef.current = bgm;
      document.body.style.backgroundImage = "url('/bg/bg.jpg')"
      document.body.style.backgroundRepeat = 'no-repeat'
      // setPokemonPool(getPokemon(apiResponse.pokemon));
      setIsLoading(false);
    }

    initialize();

  }, [])

  const renderGame = () => {
    switch(gameState) {
      case 'INIT':
        return <MainMenu startGame={() => {}} />
    }
  }


  if(isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className='h-lvh flex flex-col justify-between items-center'>

      {renderGame()}

      <footer className='w-lvw flex items-center'>
        <div className='grow'>

        </div>

        <AudioButton bgmRef={ bgmRef } />

      </footer>

    </ div>
  );

}

export default App
