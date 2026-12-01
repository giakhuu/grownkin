'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { createPetScene } from './scene';
import { petAsset, type PetEvent, type PetMotion, type PetViewState } from '../../../pets/catalog';

export default function PetCanvas({ state, event, still = false, capture = false, onHello, consume }: {
  state: PetViewState;
  event?: PetEvent;
  still?: boolean;
  capture?: boolean;
  onHello?: () => void;
  consume: (event: PetEvent) => boolean;
}) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<ReturnType<typeof createPetScene> | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [motion, setMotion] = useState<PetMotion>('idle');
  const { theme, stage, name } = state;

  useEffect(() => {
    if (!host.current) return;
    const canvas = document.createElement('canvas');
    canvas.className = 'pet-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.current.replaceChildren(canvas);
    try {
      scene.current = createPetScene(canvas, {
        theme, stage, still,
        onReady: () => { canvas.classList.add('is-ready'); setStatus('ready'); },
        onError: () => setStatus('error'),
        onMotion: setMotion,
      });
    } catch {
      queueMicrotask(() => setStatus('error'));
    }
    return () => { scene.current?.dispose(); scene.current = null; canvas.remove(); };
  }, [theme, stage, still]);

  useEffect(() => {
    if (status !== 'ready' || !event || !consume(event)) return;
    scene.current?.play(event.type === 'preview' ? event.motion : event.type === 'stage-changed' ? 'evolve' : 'celebrate');
  }, [event, status, consume]);

  const hello = () => {
    if (still || status !== 'ready' || scene.current?.play('react')) onHello?.();
  };

  return (
    <div className={`pet-display motion-${motion}`} data-status={status} data-testid="pet-display">
      <button type="button" className="pet-touch" aria-label={`Say hello to ${name}`} onClick={hello}>
        {!capture && status !== 'ready' && <Image className="pet-fallback" src={petAsset(theme, stage, 'png')} width={640} height={640} alt="" unoptimized loading="eager" />}
        <div ref={host} className="pet-canvas-host" />
      </button>
      {!capture && <span className="pet-scene-status" role="status">{status === 'error' ? 'Your companion is here in a still portrait.' : status === 'loading' ? 'Making a little room…' : motion === 'rest' ? 'A little rest feels lovely.' : motion === 'evolve' ? 'A new little chapter.' : motion === 'celebrate' ? 'A little happy dance, just for you.' : motion === 'react' ? 'Well, hello there.' : 'Tap your companion to say hello'}</span>}
    </div>
  );
}
