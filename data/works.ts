// 作品の台帳。作品はここにだけ書く。ページや部品からは直接読まず、lib/works.ts を通す（D-13）。
// 架空の作品は書かない。作りかけは status: 'draft' にする（公開されない）。
import type { Work } from '../types/work.ts';

export const works: Work[] = [];
