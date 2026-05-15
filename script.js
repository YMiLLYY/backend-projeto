const form = document.getElementById("loginForm");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (email === "" || senha === "") {
    mensagem.textContent = "Preencha e-mail e senha para continuar.";
    mensagem.style.color = "#c0392b";
    return;
  }

  mensagem.textContent = "Login realizado com sucesso!";
  mensagem.style.color = "#1493ab";
});