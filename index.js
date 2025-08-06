  
    document.addEventListener('DOMContentLoaded', function() {
            const fadeEls = document.querySelectorAll('.fade-in');
            fadeEls.forEach((el, i) => {
                let delay = el.getAttribute('data-delay') || (i * 0.2) + 's';
                el.style.animationDelay = delay;
            });
        });
  
  
        // Animate fade-in sections with delay
        document.addEventListener('DOMContentLoaded', function() {
            const fadeEls = document.querySelectorAll('.fade-in');
            fadeEls.forEach((el, i) => {
                let delay = el.style.animationDelay || (i * 0.2) + 's';
                el.style.animationDelay = delay;
            });
        });