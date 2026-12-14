let currentTheme = 'dark';

function swapTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';

    if (currentTheme === 'dark') {
        document.documentElement.style.setProperty('--primary-bg', '#121212');
        document.documentElement.style.setProperty('--secondary-bg', '#1e1e1e');
        document.documentElement.style.setProperty('--primary-text', '#e4e4e7');
        document.documentElement.style.setProperty('--secondary-text', '#9ca3af');
        document.documentElement.style.setProperty('--accent-color', '#f97316');
        document.documentElement.style.setProperty('--secondary-accent', '#cf6214');
    } else {
        document.documentElement.style.setProperty('--primary-bg', '#f8fafc');
        document.documentElement.style.setProperty('--secondary-bg', '#ffffff');
        document.documentElement.style.setProperty('--primary-text', '#18181b');
        document.documentElement.style.setProperty('--secondary-text', '#52525b');
        document.documentElement.style.setProperty('--accent-color', '#ea580c');
        document.documentElement.style.setProperty('--secondary-accent', '#c2410c');
    }
}

// Copilot was used to fix buttons needed to be clicked twice to expand/collapse content. 

const pinballExpandButton = document.querySelector('.pinball-expand');

pinballExpandButton.addEventListener('click', () => {
    const contents = document.querySelectorAll('.pinball-expanded-text');
    const isExpanded = pinballExpandButton.getAttribute('aria-expanded') === 'true';

    pinballExpandButton.setAttribute('aria-expanded', String(!isExpanded));
    contents.forEach((content) => {
        content.style.maxHeight = isExpanded ? '0px' : content.scrollHeight + 'px';
    });
});


const mechMarchExpandButton = document.querySelector('.mech-march-expand');

mechMarchExpandButton.addEventListener('click', () => {
    const contents = document.querySelectorAll('.mech-march-expanded-text');
    const isExpanded = mechMarchExpandButton.getAttribute('aria-expanded') === 'true';

    mechMarchExpandButton.setAttribute('aria-expanded', String(!isExpanded));
    contents.forEach((content) => {
        content.style.maxHeight = isExpanded ? '0px' : content.scrollHeight + 'px';
    });
});

//ScrollReveal().reveal('.site')