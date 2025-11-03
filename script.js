const botao = document.getElementById("botao");

botao.addEventListener("click", () => {
  document.body.classList.toggle("ativo");

  botao.textContent = document.body.classList.contains("ativo")
    ? "Desativar aurora 🌙"
    : "Ativar aurora 💫";
});
