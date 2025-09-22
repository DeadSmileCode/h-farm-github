document.querySelectorAll('.copy-btn').forEach(button => {
	button.addEventListener('click', () => {
		const codeBlock = button.parentElement;
		// Select all <pre> tags within the block that are NOT outputs
		const commandPres = Array.from(codeBlock.querySelectorAll('pre:not(.output)'));
		const commandText = commandPres.map(pre => pre.textContent.trim()).join('\n');
		
		navigator.clipboard.writeText(commandText).then(() => {
			button.textContent = 'Copied!';
			setTimeout(() => {
				button.textContent = 'Copy';
			}, 2000);
		}).catch(err => {
			console.error('Failed to copy: ', err);
		});
	});
});

document.querySelectorAll('nav a').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		e.preventDefault();
		const targetElement = document.querySelector(this.getAttribute('href'));
		if (targetElement) {
			targetElement.scrollIntoView({
				behavior: 'smooth'
			});
		}
	});
});

var theme = true;

function switch_theme() {
	var body = document.getElementsByTagName('html')[0];

	if(theme) {
		body.removeAttribute("theme");
	} else {
		body.setAttribute("theme", "dark");
	}
	
	theme = !theme;
}