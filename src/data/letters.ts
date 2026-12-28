// PNGs because Safari draws SVG masks as black boxes. c-1 has no mask, so it stays an SVG.
import c from '@assets/letters/mono/c.png';
import u from '@assets/letters/mono/u.png';
import n from '@assets/letters/mono/n.png';
import c1 from '@assets/letters/mono/c-1.svg';
import t from '@assets/letters/mono/t.png';
import a from '@assets/letters/mono/a.png';
import e from '@assets/letters/mono/e.png';

export interface Letter {
	id: string;
	src: string;
	alt?: string;
}

export const letters: Letter[] = [
	{
		id: 'c',
		src: c.src,
	},
	{
		id: 'u',
		src: u.src,
	},
	{
		id: 'n',
		src: n.src,
	},
	{
		id: 'c1',
		src: c1.src,
	},
	{
		id: 't',
		src: t.src,
	},
	{
		id: 'a',
		src: a.src,
	},
	{
		id: 'e',
		src: e.src,
	},
];
