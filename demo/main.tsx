import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ProgressLine, randomVerb } from '../src';

function Demo() {
  const [verb, setVerb] = useState(randomVerb);
  const [tokens, setTokens] = useState(0);

  useEffect(() => {
    const grow = setInterval(() => setTokens((t) => t + Math.round(Math.random() * 180)), 250);
    const swap = setInterval(() => setVerb(randomVerb()), 8000);
    return () => {
      clearInterval(grow);
      clearInterval(swap);
    };
  }, []);

  return (
    <>
      <h2>live</h2>
      <ProgressLine verb={verb} tokens={tokens} />

      <h2>controlled elapsed</h2>
      <ProgressLine verb="Mustering" elapsedMs={275_000} tokens={15_500} />

      <h2>no tokens</h2>
      <ProgressLine verb="Pondering" />

      <h2>custom colours and frames, sending</h2>
      <ProgressLine
        verb="Uploading"
        tokens={2_300}
        tokenDirection="up"
        color="#7aa2f7"
        shimmerColor="#c0d4ff"
        frames={['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏']}
        intervalMs={80}
      />

      <h2>animate=false</h2>
      <ProgressLine verb="Simmering" tokens={842} animate={false} />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Demo />
  </StrictMode>,
);
