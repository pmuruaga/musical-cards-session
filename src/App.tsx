import { useState } from 'react';
import { Invisible } from './games/Invisible';
import { GameLayout } from './components/GameLayout';
import { HomeScreen } from './games/Home/HomeScreen';
import { WheelGame } from './games/Wheel/WheelGame';
import { CardsGame } from './games/Cards/CardsGame';
import { SoundProvider } from './hooks/SoundProvider';
import { useGameNavigation } from './hooks/useGameNavigation';

function AppShell() {
  const { view, goHome, goWheel, goCards, setView } = useGameNavigation();

  return (
    <GameLayout
      view={view}
      onHome={goHome}
      onNavigate={(next) => setView(next)}
    >
      {view === 'home' && (
        <HomeScreen onWheel={goWheel} onCards={goCards} />
      )}
      {view === 'wheel' && <WheelGame />}
      {view === 'cards' && <CardsGame />}
    </GameLayout>
  );
}

export default function App() {
  const [event, setEvent] = useState<'home' | 'taller' | 'invisible'>('home');
  if (event === 'invisible') return <Invisible onExit={() => setEvent('home')} />;
  if (event === 'taller') return <SoundProvider><AppShell /><button className="ri-back-old" onClick={() => setEvent('home')}>← Encuentros</button></SoundProvider>;
  return <div className="ri"><main className="ri-home"><h1>Encuentros musicales</h1><div className="ri-choices"><button onClick={() => setEvent('taller')}><span>♫</span>Juntadas Taller de Canto</button><button onClick={() => setEvent('invisible')}><span>✦</span>Reuniones Invisibles<small>Una noche cuidadosamente improvisada</small></button></div></main></div>;
}
