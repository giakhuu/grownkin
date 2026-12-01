'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useSyncExternalStore, useState, useCallback, useRef, useEffect } from 'react';
import { consumeEvent } from '../../../pets/animation';
import { petAsset, type PetEvent, type PetViewState } from '../../../pets/catalog';

const PetCanvas = dynamic(() => import('./pet-canvas'), { ssr: false });
const subscribeMotion = (callback: () => void) => {
  const media = matchMedia('(prefers-reduced-motion: reduce)'); media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
};
const getMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const serverMotion = () => true;

export function PetPortrait({ state, className = '', eager = false }: { state: PetViewState; className?: string; eager?: boolean }) {
  return <Image className={className} src={petAsset(state.theme, state.stage, 'png')} width={640} height={640} alt={`${state.name}, growth stage ${state.stage} of 4`} unoptimized loading={eager ? 'eager' : 'lazy'} />;
}

export default function PetDisplay({ state, event, reducedMotion = false, capture = false }: {
  state: PetViewState;
  event?: PetEvent;
  reducedMotion?: boolean;
  capture?: boolean;
}) {
  const systemReduced = useSyncExternalStore(subscribeMotion, getMotion, serverMotion);
  const [hello, setHello] = useState(0);
  const seen = useRef(new Set(event ? [event.id] : []));
  const consume = useCallback((next: PetEvent) => consumeEvent(seen.current, next.id), []);
  const quiet = reducedMotion || systemReduced;
  useEffect(() => { if (quiet && event) consume(event); }, [quiet, event, consume]);

  if (quiet && !capture) return (
    <div className="pet-display is-still" data-status="static" data-testid="pet-display">
      <button className="pet-touch" type="button" aria-label={`Say hello to ${state.name}`} onClick={() => setHello(value => value + 1)}><PetPortrait state={state} className="pet-fallback" eager /></button>
      <span className="pet-scene-status" role="status">{hello ? `${state.name} is happy to see you. Hello ${hello > 1 ? 'again!' : 'there!'}` : 'A quiet little moment. Tap to say hello.'}</span>
    </div>
  );

  return <PetCanvas key={`${state.theme}-${state.stage}-${capture}`} state={state} event={event} still={capture} capture={capture} consume={consume} onHello={() => setHello(value => value + 1)} />;
}
