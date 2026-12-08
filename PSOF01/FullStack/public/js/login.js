document.querySelector("form").addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.querySelector("#email").value; // ajuste aos seus ids
  const senha = document.querySelector("#senha").value;

  const resposta = await fetch("http://localhost:3000/api/usuarios/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, senha })
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    alert(dados.Info || "Erro ao fazer login");
    return;
  }

  console.log("Logado:", dados);
});