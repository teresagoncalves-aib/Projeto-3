// Declaração da função principal associada ao botão HTML
function calcular() {

// 1. ENTRADA: Lê os valores dos inputs e converte-os para números
    let preco = document.getElementById('preco').value;
    let desconto = document.getElementById('desconto').value;

// 2. PROCESSAMENTO: Calcula o valor do desconto e subtrai ao preço inicial
    let valorFinal = preco - (preco * desconto / 100);
    
// 3. SAÍDA: Escreve o resultado formatado no parágrafo com id "resultado"
    document.getElementById('resultado').innerText = "Total: " + valorFinal.toFixed(2) + "€";
	
}