# DevFlow TUI

## Descrição
O **DevFlow TUI** é uma interface de terminal web (Terminal User Interface) desenvolvida como um ambiente experimental para gerenciamento de sistema e execução de comandos. O projeto foca em oferecer uma experiência minimalista e eficiente, utilizando uma arquitetura modular que separa a lógica de processamento da interface de usuário.

Este projeto foi desenvolvido com foco em boas práticas de engenharia de software, garantindo a manipulação segura do DOM e a responsividade do sistema.

## Principais Funcionalidades
* **Interpretador de Comandos Dinâmico:** Processamento em tempo real de comandos via CLI (Interface de Linha de Comando).
* **Diagnóstico de Sistema:** Utilização de Web APIs (`navigator`) para realizar um diagnóstico básico do ambiente (arquitetura do SO e estimativa de memória RAM disponível).
* **Interface TUI Responsiva:** Design inspirado em terminais clássicos, focado em performance e legibilidade.
* **Arquitetura Modular:** Separação clara de responsabilidades entre `app.js` (inicialização/ciclo de vida) e `terminal.js` (lógica de negócio).

## Tecnologias Utilizadas
* **HTML5:** Estrutura semântica do projeto.
* **CSS3:** Estilização baseada em variáveis e layout flexível.
* **JavaScript (ES6):** Manipulação de DOM, Event Listeners e lógica de diagnóstico de hardware.

## Estrutura do Projeto
```text
/devflow-tui
│
├── index.html          # Entry point
├── css/
│   └── style.css       # Estilização TUI
└── js/
    ├── app.js          # Inicialização e Event Handling
    └── terminal.js     # Lógica de processamento e comandos


## Instruções de Uso
Uma vez que o sistema esteja rodando no seu navegador:

1. **Prompt de Comando:** O cursor estará piscando no terminal, indicando que o sistema está pronto para receber entradas.
2. **Comandos Disponíveis:**
   - `help`: Lista todos os comandos que você pode utilizar.
   - `status`: Exibe informações sobre o hardware detectado (arquitetura do sistema e RAM).
   - `about`: Exibe informações sobre a versão e o autor do projeto.
   - `clear`: Limpa o histórico de comandos da tela.
3. **Interação:** Digite o comando desejado e pressione `Enter` para processar a solicitação.
