document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-contato');
    if (form) {
        const nomeInput = document.getElementById('nome');
        const emailInput = document.getElementById('email');
        const mensagemErro = document.getElementById('mensagem-erro');

        form.addEventListener('submit', function(event) {
            const nomeValue = nomeInput.value.trim();
            const emailValue = emailInput.value.trim();

            if (nomeValue === '' || emailValue === '') {
                event.preventDefault();
                mensagemErro.textContent = 'Por favor, preencha os campos de nome e e-mail.';
            } else {
                mensagemErro.textContent = '';
            }
        });
    }
    const questions = document.querySelectorAll('.faq-question');
    questions.forEach(function(question) {
        question.addEventListener('click', function() {
            this.classList.toggle('active');
            const answer = this.nextElementSibling;
            if (answer.style.maxHeight) {
                answer.style.maxHeight = null;
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });
    const slidesContainer = document.querySelector('.slides');
    const prevButton = document.querySelector('.prev-btn');
    const nextButton = document.querySelector('.next-btn');

    if (slidesContainer && prevButton && nextButton) { 
        const allSlides = document.querySelectorAll('.slide');
        let currentIndex = 0;
        const totalSlides = allSlides.length;

        function updateSlidePosition() {
            slidesContainer.style.transform = `translateX(-${currentIndex * 100}%)`;
        }

        nextButton.addEventListener('click', () => {
            currentIndex = (currentIndex < totalSlides - 1) ? currentIndex + 1 : 0;
            updateSlidePosition();
        });

        prevButton.addEventListener('click', () => {
            currentIndex = (currentIndex > 0) ? currentIndex - 1 : totalSlides - 1;
            updateSlidePosition();
        });
    }
});