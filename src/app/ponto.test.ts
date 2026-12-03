// @vitest-environment jsdom
import { describe, expect, it } from 'vitest';
import { notifyPonto } from './ponto.ts';

function capture(run: () => void) {
  const events: CustomEvent[] = [];
  const on = (e: Event) => events.push(e as CustomEvent);
  document.addEventListener('ponto:evento', on);
  run();
  document.removeEventListener('ponto:evento', on);
  return events;
}

describe('notifyPonto', () => {
  it('dispatches a localized event for the mascot', () => {
    const [pt] = capture(() => notifyPonto('planApproved', 'pt-BR'));
    expect(pt?.detail).toMatchObject({ tipo: 'carregando', titulo: 'Plano aprovado' });
    const [en] = capture(() => notifyPonto('failed', 'en-US'));
    expect(en?.detail).toMatchObject({ tipo: 'erro', titulo: 'Something failed' });
  });
});
