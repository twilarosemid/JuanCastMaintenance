import { useEffect } from 'react';
import Art from './components/Art/Art';
import Message from './components/Message/Message';
import Tape from './components/Tape/Tape';
import { startSounds } from './sounds/sounds';

export default function App() {
  useEffect(() => startSounds(), []);

  return (
    <>
      <Tape />
      <main>
        <Art />
        <Message />
      </main>
      <Tape />
    </>
  );
}
