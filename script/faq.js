export function initFaq() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const parentItem = question.closest('.faq-item');
            const isCurrentlyActive = parentItem.classList.contains('active');

            document.querySelectorAll('.faq-item.active').forEach(item => {
                if (item !== parentItem) {
                    item.classList.remove('active');
                    const icon = item.querySelector('.faq-toggle-icon');
                    if (icon) icon.textContent = '+';
                }
            });

            if (!isCurrentlyActive) {
                parentItem.classList.add('active');
                const icon = parentItem.querySelector('.faq-toggle-icon');
                if (icon) icon.textContent = '×';
            } else {
                parentItem.classList.remove('active');
                const icon = parentItem.querySelector('.faq-toggle-icon');
                if (icon) icon.textContent = '+';
            }
        });
    });
}