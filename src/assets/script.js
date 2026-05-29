document.querySelectorAll('.nav-header .links a').forEach(link => {
    // If the link's href matches the current URL path
    if (link.getAttribute('href') === window.location.pathname) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
});

// Burger menu toggle functionality
const burgerBtn = document.getElementById('navBurgerBtn');
const navLinks = document.querySelector('u.links');

if (burgerBtn && navLinks) {
    burgerBtn.addEventListener('click', () => {
        burgerBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            burgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!burgerBtn.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains('active')) {
            burgerBtn.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const links = document.querySelectorAll('.sidebar-link');
    const sections = document.querySelectorAll('section');

    function changeActiveLink() {
        let index = sections.length;

        // Determine which section is currently in view
        while(--index && window.scrollY + 100 < sections[index].offsetTop) {}
        
        links.forEach((link) => link.classList.remove('active'));
        
        // FIX: Only add the class if the link at this index actually exists
        if (links[index]) {
            links[index].classList.add('active');
        }
    }

    // Update active link on scroll
    window.addEventListener('scroll', changeActiveLink);
    
    // Smooth scroll for sidebar links
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            // FIX: Prevent crashing if a sidebar link points to an ID that doesn't exist
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});