document.querySelectorAll('.nav-header .links a').forEach(link => {
    // If the link's href matches the current URL path
    if (link.getAttribute('href') === window.location.pathname) {
        link.classList.add('active');
    } else {
        link.classList.remove('active');
    }
}); // <-- Added missing semicolon here just for cleanliness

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