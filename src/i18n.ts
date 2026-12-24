/**
 * One URL per page: every translation is rendered into the HTML and CSS shows
 * the one matching `<html lang>`, set by the script in MainHead.
 */
export const LOCALES = {
	en: { label: 'English', flag: '🇺🇸' },
	es: { label: 'Español', flag: '🇨🇴' },
	'pt-br': { label: 'Português', flag: '🇧🇷' },
};

export type Lang = keyof typeof LOCALES;
export type Multilingual = Record<Lang, string>;
