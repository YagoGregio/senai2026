const botaoEntrar = document.getElementById("botaoEntrar");
const campoEmail = document.getElementById("email");
const campoSenha = document.getElementById("senha");
const mensagemErro = document.getElementById("mensagemErro");

botaoEntrar.addEventListener("click", async (event) => {
  event.preventDefault();

  const email = campoEmail.value.trim();
  const senha = campoSenha.value;

  try {
    const resposta = await fetch("/api/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });

    const dados = await resposta.json();

    // sem "id" na resposta, o login falhou
    if (!resposta.ok || !dados.id) {
      mensagemErro.textContent = "Usuário ou senha incorretos. Tente novamente.";
      return;
    }

    window.location.href = "index.html";
  } catch (erro) {
    mensagemErro.textContent = "Não foi possível conectar ao servidor.";
  }
});

// Limpa a mensagem quando começar a digitar novamente
[campoEmail, campoSenha].forEach((campo) => {
  campo.addEventListener("input", () => {
    mensagemErro.textContent = "";
  });
});