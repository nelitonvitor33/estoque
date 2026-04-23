let estoque = JSON.parse(localStorage.getItem("estoque")) || [];

function salvar() {
  localStorage.setItem("estoque", JSON.stringify(estoque));
}

function adicionar() {
  let nome = document.getElementById("produto").value;
  let qtd = parseInt(document.getElementById("quantidade").value);
  let preco = parseFloat(document.getElementById("preco").value);

  if (!nome || !qtd || !preco) {
    alert("Preencha tudo!");
    return;
  }

  estoque.push({ nome, qtd, preco });
  salvar();
  atualizar();
}

function remover(index) {
  estoque.splice(index, 1);
  salvar();
  atualizar();
}

function atualizar() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  estoque.forEach((item, index) => {
    lista.innerHTML += `
      <li>
        ${item.nome} | Qtd: ${item.qtd} | R$ ${item.preco}
        <br>
        <button onclick="entrada(${index})">+ Entrada</button>
        <button onclick="saida(${index})">- Saída</button>
        <button onclick="remover(${index})">❌</button>
      </li>
    `;
  });
}

function entrada(index) {
  let valor = parseInt(prompt("Quantidade de entrada:"));
  if (valor) {
    estoque[index].qtd += valor;
    salvar();
    atualizar();
  }
}

function saida(index) {
  let valor = parseInt(prompt("Quantidade de saída:"));
  if (valor) {
    estoque[index].qtd -= valor;
    salvar();
    atualizar();
  }
}

atualizar();