import type { ReactNode } from 'react';

const TONES = {
  ruri: 'border-ruri/40 text-ruri',
  hisui: 'border-hisui/40 text-hisui',
  plain: 'border-line text-mute',
} as const;

export function Tag({ children, tone = 'plain' }: { children: ReactNode; tone?: keyof typeof TONES }) {
  return (
    <span className={`inline-block rounded-full border px-3 py-0.5 text-xs leading-6 ${TONES[tone]}`}>{children}</span>
  );
}
