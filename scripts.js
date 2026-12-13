document.addEventListener('DOMContentLoaded', () => {

    const buttons = document.querySelectorAll('.dropdown-btn');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            button.classList.toggle('active');
        });
    });

});