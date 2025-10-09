
const API = "http://localhost:3000";

document.getElementById("cadastro").addEventListener('submit', async function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();
  const telefone = document.getElementById("telefone").value.trim();
  const data = document.getElementById("data").value;
  const horario = parseInt(document.getElementById("horario").value);
  const servico = document.getElementById("servico").value;

  if (!nome || !email || !telefone || !data || servico === "") {
    alert("Preencha todos os campos");
    return;
  }

  if (isNaN(horario)) {
    alert("Informe uma hora válida!");
    return;
  }

  try {
    const database = await fetch(`${API}/cadastra`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        nome,
        email,
        telefone,
        data,
        horario,
        servico
      })
    });

    const banco = await database.json();

    if (!database.ok) {
      alert(banco.error || "Usuário não cadastrado");
      return;
    }

    alert("Agendamento cadastrado com sucesso!");

     const numeroBarbeiro = "558188577475";
    const mensagem = `Novo agendamento:
Nome: ${nome}
Email: ${email}
Telefone: ${telefone}
Data: ${data}
Horário: ${horario}h
Serviço: ${servico}`;

    const linkWhatsApp = `https://wa.me/${numeroBarbeiro}?text=${encodeURIComponent(mensagem)}`;

    // Abre o WhatsApp em nova aba
    window.open(linkWhatsApp, "_blank");
    
  } catch (err) {
    alert("Erro ao conectar ao servidor");
    console.error(err);
  }
});
