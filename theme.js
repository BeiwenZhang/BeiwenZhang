(() => {
    const key = 'beiwen-theme';
    let savedTheme = 'light';
    try {
        savedTheme = localStorage.getItem(key) === 'dark' ? 'dark' : 'light';
    } catch {
        // Browsers may disable local storage.
    }
    document.documentElement.dataset.theme = savedTheme;

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.getElementById('theme-toggle');
        if (button) {
            const updateButton = () => {
                const isDark = document.documentElement.dataset.theme === 'dark';
                button.textContent = isDark ? 'Light mode ◑' : 'Dark mode ◐';
                button.setAttribute('aria-pressed', String(isDark));
            };

            updateButton();
            button.addEventListener('click', () => {
                const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
                document.documentElement.dataset.theme = nextTheme;
                try {
                    localStorage.setItem(key, nextTheme);
                } catch {
                    // The selected theme still applies for this page.
                }
                updateButton();
            });
        }

        // Click-to-zoom lightbox for research figures
        const figureLinks = document.querySelectorAll('.figure-link');
        if (figureLinks.length > 0) {
            const lightbox = document.createElement('div');
            lightbox.className = 'publication-lightbox';
            lightbox.setAttribute('role', 'dialog');
            lightbox.setAttribute('aria-modal', 'true');
            lightbox.setAttribute('aria-label', 'Enlarged figure preview');

            const previewImg = document.createElement('img');
            previewImg.alt = '';
            lightbox.appendChild(previewImg);
            document.body.appendChild(lightbox);

            const closeLightbox = () => {
                lightbox.classList.remove('is-open');
                document.body.classList.remove('publication-lightbox-open');
            };

            figureLinks.forEach((link) => {
                link.addEventListener('click', (event) => {
                    event.preventDefault();
                    const thumb = link.querySelector('img');
                    previewImg.src = link.getAttribute('href') || (thumb ? thumb.src : '');
                    previewImg.alt = thumb ? thumb.alt : 'Figure preview';
                    lightbox.classList.add('is-open');
                    document.body.classList.add('publication-lightbox-open');
                });
            });

            lightbox.addEventListener('click', closeLightbox);
            document.addEventListener('keydown', (event) => {
                if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
                    closeLightbox();
                }
            });
        }
    });
})();
