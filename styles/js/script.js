const botaoTema = document.getElementById("tema-btn");
const body = document.body;

botaoTema.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  // Muda o ícone conforme o tema
  if (body.classList.contains("dark-mode")) {
    botaoTema.textContent = "☀️";
  } else {
    botaoTema.textContent = "🌙";
  }
});

// Atualiza o ano automaticamente no rodapé
const anoSpan = document.getElementById("ano");
anoSpan.textContent = new Date().getFullYear();