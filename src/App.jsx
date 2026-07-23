import { useState } from 'react'
import AudioButton from './components/AudioButton';
import MainMenu from './components/MainMenu'
import './index.css'

function App() {
  const [score, setScore] = useState({
    current: 0,
    best: 0
  });

  const [gameState, setGameState] = useState('INIT');

  const renderGame = () => {
    switch(gameState) {
      case 'INIT':
        return <MainMenu startGame={() => {}} />
    }
  }

  return (
    <div className='h-lvh flex flex-col justify-between items-center'>

    {renderGame()}


    <footer className='w-lvw flex items-center'>
      <div className='grow'>
        
      </div>

      <AudioButton />

    </footer>

    </ div>
  );

}

export default App
