document.addEventListener('DOMContentLoaded', () => {
    
    // Inicializa AOS (Animate On Scroll)
    AOS.init({
        duration: 900,
        once: true,
        offset: 80,
        easing: 'ease-out-quart'
    });

    // Animação suave para o botão "Ver Grade"
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

});