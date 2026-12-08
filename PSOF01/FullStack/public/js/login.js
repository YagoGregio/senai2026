const form = document.querySelector("form");

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // impede a página de recarregar

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value;

  try {
    const resposta = await fetch("http://localhost:3000/usuarios/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha }),
    });

    const dados = await resposta.json();

    if (!resposta.ok) {
      alert(dados.Info || "Erro ao fazer login");
      return;
    }

    localStorage.setItem("usuario", JSON.stringify(dados));
    alert(`Bem-vindo, ${dados.nome}!`);
    // window.location.href = "./home.html";
  } catch (err) {
    console.error(err);
    alert("Não foi possível conectar ao servidor");
  }
});