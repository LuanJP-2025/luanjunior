// Aguarda o carregamento do HTML para executar os scripts
document.addEventListener('DOMContentLoaded', function() {
    
    // Seleciona o formulário pelo ID
    const form = document.getElementById('formContato');

    // Escuta o evento de 'submit' (envio) do formulário
    form.addEventListener('submit', function(event) {
        
        // Evita que a página recarregue ao clicar em enviar
        event.preventDefault();

        // Pega os valores digitados nos campos
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação 1: Verifica se todos os campos estão preenchidos
        if (nome === '' || email === '' || mensagem === '') {
            alert('Por favor, preencha todos os campos antes de enviar.');
            return; // Para a execução da função aqui
        }

        // Validação 2: Verifica o formato do e-mail com uma Expressão Regular básica
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            alert('Por favor, insira um e-mail válido (exemplo: usuario@dominio.com).');
            return;
        }

        // Simulação do envio: se passar por todas as validações, exibe sucesso
        alert('Mensagem enviada com sucesso! Obrigado pelo contato, ' + nome + '.');

        // Limpa os campos do formulário após o envio
        form.reset();
    });

    // LÓGICA PARA DESTACAR O MENU
    
    // Seleciona todas as seções e todos os links do menu
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    // Escuta o evento de rolagem (scroll) da página
    window.addEventListener('scroll', function() {
        let current = '';

        // Verifica a posição de cada seção
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            // O número 150 é um ajuste para compensar a altura do menu fixo no topo
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        // Remove a classe 'ativo' de todos os links e adiciona apenas no correspondente
        navLinks.forEach(link => {
            link.classList.remove('ativo');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('ativo');
            }
        });
    });

    // LÓGICA DO MODAL (JANELA FLUTUANTE DE IMAGENS)

    // 1. Pega os elementos que criamos no HTML
    const modal = document.getElementById("meuModal");
    const imgModal = document.getElementById("imagemModal");
    const btnFechar = document.querySelector(".fechar");
    
    // 2. Pega TODAS as imagens que têm a classe 'img-projeto'
    const imagensProjeto = document.querySelectorAll(".img-projeto");

    // 3. Adiciona um evento de clique para cada miniatura
    imagensProjeto.forEach(img => {
        img.addEventListener('click', function() {
            modal.style.display = "block"; // Mostra a janela flutuante
            imgModal.src = this.src;       // Pega o 'src' da imagem clicada e joga no modal
        });
    });

    // 4. Lógica para fechar o modal clicando no "X"
    btnFechar.addEventListener('click', function() {
        modal.style.display = "none"; // Esconde a janela
    });

    // 5. Lógica extra: fechar o modal se o usuário clicar no fundo preto
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });

});