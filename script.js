document.addEventListener('DOMContentLoaded', function() {
    const memberCards = document.querySelectorAll('.member-card');
    const backButtons = document.querySelectorAll('.back-to-group');
    const pages = document.querySelectorAll('.page');
    const groupPage = document.getElementById('group-page');

    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });

        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            window.scrollTo(0, 0); // Cuộn lên đầu trang
        }
    }

    memberCards.forEach(card => {
        card.addEventListener('click', function() {
            const targetPageId = this.dataset.target;
            showPage(targetPageId);
        });
    });

    backButtons.forEach(button => {
        button.addEventListener('click', function() {
            showPage('group-page');
        });
    });
});
