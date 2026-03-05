// script.js

// 1. Efeito: Botão "Saiba mais sobre Greenwashing" mostra mensagem
document.addEventListener('DOMContentLoaded', function() {
    const btnGreen = document.getElementById('btnGreenwashing');
    const msgGreen = document.getElementById('mensagemGreenwashing');

    if (btnGreen) {
        btnGreen.addEventListener('click', function() {
            msgGreen.textContent = 'Greenwashing é enganar o consumidor. Exija provas!';
            msgGreen.classList.add('visivel');
            // Efeito extra: mudar cor do botão
            btnGreen.style.backgroundColor = '#c8e6c9';
        });
    }

    // 2. Efeito: Contador de CO2 economizado (simulação)
    const btnReciclar = document.getElementById('btnReciclar');
    const co2Display = document.getElementById('co2Economizado');
    let co2Total = 0;

    if (btnReciclar) {
        btnReciclar.addEventListener('click', function() {
            // Cada clique simula a reciclagem de um celular que economiza cerca de 50kg de CO2
            co2Total += 50;
            co2Display.textContent = co2Total + ' kg de CO2 economizados';
            // Efeito visual: aumentar tamanho do texto
            co2Display.style.fontSize = '1.5rem';
            co2Display.style.color = '#1b5e20';
            co2Display.style.transition = 'all 0.3s';
        });
    }

    // 3. Efeito: Cards de setor - ao clicar, mostra/esconde detalhes
    const cardsSetor = document.querySelectorAll('.card-setor');
    
    cardsSetor.forEach(card => {
        card.addEventListener('click', function() {
            // Pega o id dos detalhes correspondente (armazenado no atributo data-setor)
            const setor = this.dataset.setor;
            const detalhesId = 'detalhes-' + setor;
            const detalhes = document.getElementById(detalhesId);
            
            // Se os detalhes estão visíveis, esconde; senão, mostra
            if (detalhes.style.display === 'none' || detalhes.style.display === '') {
                // Primeiro esconde todos os detalhes (para só um abrir por vez - opcional)
                document.querySelectorAll('.detalhes-setor').forEach(d => d.style.display = 'none');
                detalhes.style.display = 'block';
                // Muda a cor do card para indicar que está ativo
                this.style.backgroundColor = '#c8e6c9';
            } else {
                detalhes.style.display = 'none';
                this.style.backgroundColor = 'white';
            }
        });
    });

    // 4. (Extra) Efeito de suavização no scroll do menu
    const menuLinks = document.querySelectorAll('.menu a[href^="#"]');
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 5. (Extra) Pequena animação ao passar o mouse nos cards de dados
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#e8f5e9';
        });
        card.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'white';
        });
    });
});