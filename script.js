const accordion = document.querySelector('[data-accordion]');

if (accordion) {
    accordion.addEventListener('click', (event) => {
        const trigger = event.target.closest('.accordion-item');
        if (!trigger) return;

        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        accordion.querySelectorAll('.accordion-item').forEach((item) => {
            if (item !== trigger) {
                item.setAttribute('aria-expanded', 'false');
            }
        });

        trigger.setAttribute('aria-expanded', String(!isExpanded));
    });
}
