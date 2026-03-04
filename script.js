const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navLinks');
const notification = document.getElementById('notification');

let activeLink = null;

hamburger.addEventListener('click', () => {
	hamburger.classList.toggle('active');
	navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach((link) => {
	link.addEventListener('click', (e) => {
		e.preventDefault();

		if (activeLink) {
			activeLink.classList.remove('active-link');
		}

		activeLink = link;
		activeLink.classList.add('active-link');

		notification.textContent = 'Loading page...';
		notification.classList.add('show');

		setTimeout(() => {
			notification.textContent = 'Page Loaded!';
			setTimeout(() => {
				notification.classList.remove('show');
			}, 1000);
		}, 2000);

		hamburger.classList.remove('active');
		navMenu.classList.remove('active');
	});
});
