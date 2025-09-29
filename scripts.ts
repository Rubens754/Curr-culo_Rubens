// script.ts - TypeScript (fonte). Compile com `tsc script.ts` se desejar gerar JS automaticamente.


function setCurrentYear(elementId: string): void {
const el = document.getElementById(elementId);
if (!el) return;
el.textContent = new Date().getFullYear().toString();
}


function safeGetElement(id: string): HTMLElement | null {
return document.getElementById(id);
}


function init(): void {
setCurrentYear('year');


const printBtn = safeGetElement('printBtn');
if (printBtn) {
printBtn.addEventListener('click', () => window.print());
}


const themeBtn = safeGetElement('themeBtn');
if (themeBtn) {
themeBtn.addEventListener('click', () => {
document.documentElement.classList.toggle('dark');
if (document.documentElement.classList.contains('dark')) {
document.documentElement.style.setProperty('--bg', '#0f1724');
document.documentElement.style.setProperty('--card', '#0b1220');
document.documentElement.style.setProperty('--text', '#e6eef8');
document.documentElement.style.setProperty('--muted', '#aab6d1');
} else {
document.documentElement.style.removeProperty('--bg');
document.documentElement.style.removeProperty('--card');
document.documentElement.style.removeProperty('--text');
document.documentElement.style.removeProperty('--muted');
}
});
}const nomeEl = safeGetElement('nome');
if (nomeEl) {
nomeEl.addEventListener('click', () => {
const novo = prompt('Digite seu nome completo:', nomeEl.textContent || '');
if (novo) nomeEl.textContent = novo;
});
}
}


document.addEventListener('DOMContentLoaded', init);