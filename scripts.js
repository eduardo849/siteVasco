document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('form-contato');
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
            
            alert('Inscrição realizada com sucesso!');
        }
    });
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
});