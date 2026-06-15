// js/app.js

document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('input');
    const output = document.getElementById('output');

    // Mensagens de boas-vindas
    const welcomeMessages = [
        "Bem-vindo ao DevFlow TUI v1.0.0",
        "Ambiente de prototipagem carregado.",
        "Digite 'help' para listar os comandos disponíveis."
    ];

    // Insere as mensagens no DOM de forma segura
    welcomeMessages.forEach(msg => {
        const div = document.createElement('div');
        div.textContent = msg;
        output.appendChild(div);
    });

    // Garante que o input sempre tenha foco
    document.addEventListener('click', () => {
        input.focus();
    });

    // Foco inicial ao carregar a página
    input.focus();

    console.log("Sistema DevFlow carregado corretamente.");
});