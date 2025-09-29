document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------
  // Preencher o ano automaticamente
  // ------------------------------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ------------------------------
  // Botão de imprimir
  // ------------------------------
  const printBtn = document.getElementById('printBtn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  // ------------------------------
  // Alternar tema claro / escuro
  // ------------------------------
  const themeBtn = document.getElementById('themeBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const root = document.documentElement;
      const isDark = root.classList.toggle('dark');

      if (isDark) {
        root.style.setProperty('--bg', '#0f1724');
        root.style.setProperty('--card', '#0b1220');
        root.style.setProperty('--text', '#e6eef8');
        root.style.setProperty('--muted', '#aab6d1');
      } else {
        root.style.removeProperty('--bg');
        root.style.removeProperty('--card');
        root.style.removeProperty('--text');
        root.style.removeProperty('--muted');
      }

      localStorage.setItem('darkTheme', isDark);
    });

    if (localStorage.getItem('darkTheme') === 'true') themeBtn.click();
  }

  // ------------------------------
  // Clique para editar o nome
  // ------------------------------
  const nomeEl = document.getElementById('nome');
  if (nomeEl) nomeEl.addEventListener('click', () => {
    const novo = prompt('Digite seu nome completo:', nomeEl.textContent);
    if (novo) nomeEl.textContent = novo;
  });

  // ------------------------------
  // Botão da página de introdução
  // ------------------------------
  const startBtn = document.getElementById('start-btn');
  if (startBtn) startBtn.addEventListener('click', () => {
    const introSection = document.getElementById('intro');
    if (introSection) introSection.classList.remove('active');

    const hero = document.querySelector('.hero');
    if (hero) hero.scrollIntoView({ behavior: 'smooth' });
  });

  // ------------------------------
  // Animação dos ícones da introdução
  // ------------------------------
  const icons = document.querySelectorAll('.intro-icons span');
  let currentIcon = 0;

  if (icons.length > 0) {
    icons[currentIcon].classList.add('active');

    setInterval(() => {
      icons[currentIcon].classList.remove('active');
      currentIcon = (currentIcon + 1) % icons.length;
      icons[currentIcon].classList.add('active');
    }, 1200);
  }
});
//----------Para transição da barra e navegação ------

  window.onload = function() {
    const navBar = document.querySelector('.main-nav');
    const content = document.querySelector('.intro-content');
    const icons = document.querySelector('.intro-icons');
    const button = document.querySelector('#start-btn');

    // Atraso para a navegação aparecer
    setTimeout(() => {
      navBar.classList.add('active');
    }, 400);

    // Atraso para o conteúdo principal aparecer
    setTimeout(() => {
      content.classList.add('active');
    }, 1000);

  };

// -----------------------------------------------------
// Voltar para a introdução
// ------------------------------
const backIntroBtn = document.getElementById('back-intro-btn');
if (backIntroBtn) {
  backIntroBtn.addEventListener('click', () => {
    const introSection = document.getElementById('intro');
    if (introSection) introSection.classList.add('active');

    // Rola para o topo da introdução
    introSection.scrollIntoView({ behavior: 'smooth' });
  });

  
}

