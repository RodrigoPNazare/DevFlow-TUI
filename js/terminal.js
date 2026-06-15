// js/terminal.js

const output = document.getElementById('output');
const input = document.getElementById('input');

const commands = {
    help: () => "Comandos disponíveis: help, clear, status, about",
    clear: () => { output.innerHTML = ""; return ""; },
    
    // Comando status atualizado para detectar x64
    status: () => {
        const mem = navigator.deviceMemory ? `${navigator.deviceMemory}GB` : "Indisponível";
        
        // Verifica a arquitetura real através do User Agent
        const arch = navigator.userAgent.includes("WOW64") || navigator.userAgent.includes("Win64") 
                     ? "x64" 
                     : "x86";
                     
        return `Sistema: Windows ${arch} | RAM (Browser Limits): ${mem}`;
    },
    
    about: () => "DevFlow TUI v1.0.0 - Projeto RodrigoPNazare"
};

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const cmd = input.value.trim().toLowerCase();
        const response = commands[cmd] ? commands[cmd]() : "Comando não encontrado. Digite 'help'.";
        
        output.innerHTML += `<div>> ${input.value}</div>`;
        output.innerHTML += `<div>${response}</div>`;
        
        input.value = "";
        window.scrollTo(0, document.body.scrollHeight);
    }
});