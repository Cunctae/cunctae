// Used by the falling pieces on the home page and by /projects.
// a name we have reserved, with nothing built yet: hidden until it exists
const soon = (name: string, en: string, es: string, pt: string) => ({
	name,
	logo: `/works/logos/${name.toLowerCase()}.svg`,
	href: undefined,
	text: { en: `Coming soon. ${en}`, es: `Próximamente. ${es}`, 'pt-br': `Em breve. ${pt}` },
	hidden: true,
});

export const projects = [
	{
		name: 'Cunctum UI',
		logo: '/works/logos/cunctum-ui.svg',
		href: 'https://ui.cunctae.com',
		text: {
			en: 'Our design system on the web: small, typed components in TypeScript and CSS.',
			es: 'Nuestro sistema de diseño en la web: componentes pequeños y tipados en TypeScript y CSS.',
			'pt-br': 'Nosso sistema de design na web: componentes pequenos e tipados em TypeScript e CSS.',
		},
	},
	{
		name: 'Forma',
		logo: '/works/logos/forma.svg',
		href: 'https://github.com/Cunctae/forma',
		text: {
			en: 'Define a design system once and get native code for web, mobile, desktop and the command line.',
			es: 'Define un sistema de diseño una vez y obtén código nativo para web, móvil, escritorio y terminal.',
			'pt-br': 'Defina um sistema de design uma vez e gere código nativo para web, mobile, desktop e terminal.',
		},
	},
	{
		name: 'Tessera',
		logo: '/works/logos/tessera.svg',
		href: 'https://github.com/Cunctae/tessera',
		text: {
			en: 'Reads design token files into typed values.',
			es: 'Lee archivos de design tokens como valores tipados.',
			'pt-br': 'Lê arquivos de design tokens como valores tipados.',
		},
	},
	{
		// no public link yet
		name: 'Juncta',
		logo: '/works/logos/juncta.svg',
		href: undefined,
		text: {
			en: 'Shared money for couples, families and friends.',
			es: 'Dinero compartido para parejas, familias y amigos.',
			'pt-br': 'Dinheiro compartilhado para casais, famílias e amigos.',
		},
	},
	soon('Atrium', "A starting point for new sites.", 'Plantilla para arrancar sitios.', 'Um ponto de partida para sites.'),
	soon('Bulla', "Chat and comments.", 'Chat y comentarios.', 'Chat e comentários.'),
	soon('Diarium', "The studio's journal.", 'La bitácora del estudio.', 'O diário do estúdio.'),
	soon('Epistula', "A newsletter.", 'Un boletín.', 'Um boletim.'),
	soon('Gradus', "Habit tracking.", 'Seguimiento de hábitos.', 'Acompanhamento de hábitos.'),
	soon('Horologium', "Time tracking.", 'Registro de tiempo.', 'Registro de tempo.'),
	soon('Imago', "A library of free photos.", 'Banco de fotos libres.', 'Banco de fotos livres.'),
	soon('Kalendae', "A calendar.", 'Un calendario.', 'Um calendário.'),
	soon('Libellus', "Zines and poetry books.", 'Fanzines y poemarios.', 'Zines e livros de poesia.'),
	soon('Murus', "A gallery of street art.", 'Galería de arte urbano.', 'Galeria de arte urbana.'),
	soon('Nota', "A plain text editor.", 'Un editor de texto simple.', 'Um editor de texto simples.'),
	soon('Orbis', "A map of the community.", 'Mapa de la comunidad.', 'Mapa da comunidade.'),
	soon('Pictura', "A gallery of art and design.", 'Galería de arte y diseño.', 'Galeria de arte e design.'),
	soon('Quilta', "Patchwork patterns.", 'Patrones de retazos.', 'Padrões de retalhos.'),
	soon('Radix', "Repository templates.", 'Plantillas de repositorios.', 'Modelos de repositórios.'),
	soon('Semita', "Routes and walks.", 'Rutas y recorridos.', 'Rotas e percursos.'),
	soon('Umbra', "Dark mode and contrast.", 'Modo oscuro y contraste.', 'Modo escuro e contraste.'),
	soon('Xystus', "A virtual exhibition.", 'Exposición virtual.', 'Exposição virtual.'),
	soon('Ymnus', "Music.", 'Música.', 'Música.'),
	soon('Zona', "Sewing patterns.", 'Patrones de costura.', 'Moldes de costura.'),
].filter((p) => !("hidden" in p)).sort((a, b) => a.name.localeCompare(b.name));
