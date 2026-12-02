
/* =========================================
   MUKESH KUMAR BHARDWAZ — PORTFOLIO
   Vanilla JavaScript
========================================= */


/* 1. MOBILE NAVIGATION */

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', () => {

        const isOpen = navLinks.classList.toggle('open');

        menuToggle.setAttribute(
            'aria-expanded',
            String(isOpen)
        );

        menuToggle.setAttribute(
            'aria-label',
            isOpen ? 'Close navigation' : 'Open navigation'
        );

    });

    // Close menu after clicking a navigation link

    navLinks.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navLinks.classList.remove('open');

            menuToggle.setAttribute(
                'aria-expanded',
                'false'
            );

            menuToggle.setAttribute(
                'aria-label',
                'Open navigation'
            );

        });

    });

}


/* 2. AUTOMATIC COPYRIGHT YEAR */

const yearElement = document.getElementById('year');

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* 3. EMAIL PLACEHOLDER VALIDATION */

document.querySelectorAll('[data-placeholder]').forEach(link => {

    link.addEventListener('click', event => {

        if (link.href.includes('YOUR_EMAIL@example.com')) {

            event.preventDefault();

            alert(
                'Please update your professional email address in index.html before publishing.'
            );

        }

    });

});


/* 4. SMOOTH SCROLLING */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(event) {

        const targetId = this.getAttribute('href');

        if (!targetId || targetId === '#') return;

        const targetElement = document.querySelector(targetId);

        if (targetElement) {

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

        }

    });

});


/* 5. CONSOLE MESSAGE */

console.log(
    '%cWelcome to Mukesh Kumar Bhardwaz Portfolio!',
    'color: #62d8e5; font-size: 16px; font-weight: bold;'
);

console.log(
    'IT Engineer | ERP Implementation | IT & Operations'
);
