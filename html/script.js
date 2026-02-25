document.addEventListener('DOMContentLoaded', () => {
    const greeting = document.querySelector('.greeting');
    if (greeting) {
        const text = greeting.innerText;
        greeting.innerText = '';
        let i = 0;

        function typeWriter() {
            if (i < text.length) {
                greeting.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        typeWriter();
    }

    const revealElements = document.querySelectorAll('.reveal');

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    const themeBtn = document.getElementById('theme-toggle');
    const body = document.body;

    

    
    });