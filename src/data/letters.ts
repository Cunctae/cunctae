import c from '@assets/letters/mono/c.svg';
import u from '@assets/letters/mono/u.svg';
import n from '@assets/letters/mono/n.svg';
import c1 from '@assets/letters/mono/c-1.svg';
import t from '@assets/letters/mono/t.svg';
import a from '@assets/letters/mono/a.svg';
import e from '@assets/letters/mono/e.svg';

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
