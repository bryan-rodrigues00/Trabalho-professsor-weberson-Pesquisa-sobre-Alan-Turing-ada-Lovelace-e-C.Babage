function alterarAba(evento, nomePessoa) {
    // 1. Seleciona todos os elementos de conteúdo e esconde-os
    const conteudos = document.querySelectorAll('.tab-content');
    conteudos.forEach(content => {
        content.classList.remove('active');
    });

    // 2. Seleciona todos os botões e remove a classe 'active'
    const botoes = document.querySelectorAll('.tab-link');
    botoes.forEach(button => {
        button.classList.remove('active');
    });

    // 3. Mostra o conteúdo da aba clicada
    document.getElementById(nomePessoa).classList.add('active');

    // 4. Adiciona a classe 'active' ao botão que foi clicado
    evento.currentTarget.classList.add('active');
}