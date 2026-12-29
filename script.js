const raiz = document.documentElement;

// Tema: usa el del sistema hasta que la persona elige uno, y luego lo recuerda
document.querySelector('#tema').addEventListener('click', () => {
	const esOscuro = raiz.dataset.theme
		? raiz.dataset.theme === 'dark'
		: matchMedia('(prefers-color-scheme: dark)').matches;
	const nuevo = esOscuro ? 'light' : 'dark';

	raiz.dataset.theme = nuevo;
	try {
		localStorage.setItem('tema', nuevo);
	} catch {
		// Sin almacenamiento, el tema solo dura esta visita
	}
});

// Copiar el correo al portapapeles
document.querySelector('#copiar').addEventListener('click', async (evento) => {
	const boton = evento.currentTarget;
	try {
		await navigator.clipboard.writeText('johanrf.dev@gmail.com');
		boton.textContent = 'Correo copiado';
	} catch {
		boton.textContent = 'Cópialo a mano, arriba';
	}
	setTimeout(() => (boton.textContent = 'Copiar correo'), 2500);
});
