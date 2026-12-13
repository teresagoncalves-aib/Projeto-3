// 1. Função de cálculo: recebe parâmetros e devolve o resultado com return
function calcularDesconto(preco, desconto) {
  return preco - (preco * desconto / 100);
}

// 2. Função ligada ao botão HTML: trata da interação com a página (DOM)
function calcular() {
  // ENTRADA: Lê os valores dos inputs e converte-os explicitamente para números
  let preco = Number(document.getElementById('preco').value);
  let desconto = Number(document.getElementById('desconto').value);

  // PROCESSAMENTO: Chama a função com argumentos e guarda o valor devolvido
  let valorFinal = calcularDesconto(preco, desconto);

  // SAÍDA: Escreve o resultado formatado no parágrafo com id "resultado"
  document.getElementById('resultado').innerText = "Total: " + valorFinal.toFixed(2) + "€";
}