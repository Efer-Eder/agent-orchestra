import type { Locale } from '../domain/locale.ts';

export type PontoKind = 'sucesso' | 'erro' | 'info' | 'carregando';
export type PontoMoment =
  | 'planReady'
  | 'planApproved'
  | 'planRejected'
  | 'finalReady'
  | 'finalAccepted'
  | 'taskDone'
  | 'failed';

const TEXT: Record<PontoMoment, { kind: PontoKind; pt: [string, string]; en: [string, string] }> = {
  planReady: {
    kind: 'info',
    pt: ['Plano pronto', 'O Planner terminou. Leia as tarefas e aprove ou rejeite.'],
    en: ['Plan ready', 'The Planner is done. Read the tasks, then approve or reject.'],
  },
  planApproved: {
    kind: 'carregando',
    pt: ['Plano aprovado', 'O Builder vai propor os diffs. Nada é gravado ainda.'],
    en: ['Plan approved', 'The Builder will propose diffs. Nothing is written yet.'],
  },
  planRejected: {
    kind: 'info',
    pt: ['Plano rejeitado', 'Nada foi executado. Peça um ajuste se quiser tentar de novo.'],
    en: ['Plan rejected', 'Nothing ran. Ask for an adjustment to try again.'],
  },
  finalReady: {
    kind: 'info',
    pt: ['Revisão pronta', 'Confira os diffs e a revisão antes da aprovação final.'],
    en: ['Review ready', 'Check the diffs and the review before the final approval.'],
  },
  finalAccepted: {
    kind: 'sucesso',
    pt: ['Proposta aceita', 'Tarefa concluída. Na demo nada vai para o disco.'],
    en: ['Proposal accepted', 'Task completed. Nothing is written to disk in the demo.'],
  },
  taskDone: {
    kind: 'sucesso',
    pt: ['Tarefa concluída', 'A sessão fechou sem pendências.'],
    en: ['Task completed', 'The session closed with nothing pending.'],
  },
  failed: {
    kind: 'erro',
    pt: ['Algo falhou', 'Veja o erro na conversa. Dá para tentar de novo.'],
    en: ['Something failed', 'See the error in the conversation. You can try again.'],
  },
};

/**
 * Tells the Ponto mascot (only present on the hosted demo page) what just
 * happened. It is a plain DOM event: without the mascot nothing listens and
 * nothing breaks, which is the case in the desktop app and in tests.
 */
export function notifyPonto(moment: PontoMoment, locale: Locale): void {
  if (typeof document === 'undefined') return;
  const entry = TEXT[moment];
  const [titulo, texto] = locale === 'en-US' ? entry.en : entry.pt;
  document.dispatchEvent(
    new CustomEvent('ponto:evento', { detail: { tipo: entry.kind, titulo, texto } }),
  );
}
