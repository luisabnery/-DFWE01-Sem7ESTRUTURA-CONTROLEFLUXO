// 1. Dados iniciais

let nome = prompt("Qual é o seu nome?");

let rendaInput;
while (true) {
  rendaInput = prompt("Qual é a sua renda mensal?");
  if (!isNaN(Number(rendaInput)) && rendaInput.trim() !== "") break;
  alert("Digite um número válido.");
}
let renda = Number(rendaInput);

let qtdInput;
while (true) {
  qtdInput = prompt("Quantas despesas você vai lançar? (1 a 5)");
  if (!isNaN(Number(qtdInput)) && qtdInput.trim() !== "") break;
  alert("Digite um número válido.");
}
let qtd = Number(qtdInput);
if (qtd < 1) {
    qtd = 1;
}
if (qtd > 5) {
    qtd = 5;
}

// 2. Lançamento de despesas com for

let totalDespesas = 0;
 
for (let i = 1; i <= qtd; i++) {
  let despesaInput;
  while (true) {
    despesaInput = prompt("Despesa " + i + ": qual o valor?");
    if (!isNaN(Number(despesaInput)) && despesaInput.trim() !== "") break;
    alert("Digite um número válido.");
  }
  totalDespesas += Number(despesaInput);
}
 
// 3. Análise com if/else
 
let sobra = renda - totalDespesas;
let classificacao;
 
if (totalDespesas > renda) {
  classificacao = "⚠️ Atenção: você gastou mais do que ganhou.";
} else {
  if (sobra >= renda * 0.30) {
    classificacao = "✅ Ótimo: boa margem de sobra.";
  } else {
    classificacao = "🙂 Ok: dá para melhorar a sobra.";
  }
}
 
// 4. Saída final
 
let resultado =
  "Nome: " + nome + "\n" +
  "Renda: R$ " + renda.toFixed(2) + "\n" +
  "Total de despesas: R$ " + totalDespesas.toFixed(2) + "\n" +
  "Sobra: R$ " + sobra.toFixed(2) + "\n" +
  classificacao;
 
alert(resultado);
 
console.log("==== Orçamento Pessoal ====");
console.log("Nome: " + nome);
console.log("Renda: R$ " + renda.toFixed(2));
console.log("Total de despesas: R$ " + totalDespesas.toFixed(2));
console.log("Sobra: R$ " + sobra.toFixed(2));
console.log(classificacao);