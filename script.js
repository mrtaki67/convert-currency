//  Cotação de moedas do dia
const USD = 5.45
const EUR = 6.37
const GBP = 7.37

// Obtendo os elementos do formulário
const form = document.querySelector('form')
const amount = document.getElementById('amount')
const currency = document.getElementById('currency')
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

// Manipulando o input amount para receber somente números
amount.addEventListener("input", (e) => {
  const hasCharactersRegex = /\D+/g
  amount.value = amount.value.replace(hasCharactersRegex, '')
})

// Capturando o evento de submit (enivar) do formulário
form.onsubmit = (e) => {
  e.preventDefault()

  switch(currency.value){
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break
    case "EUR": 
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
  }

}

// Função para converter a moeda
function convertCurrency(amount, price, symbol){
  try {
    // Exibindo a cotação da moeda selecionada.
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

    // Calcula o total
    let total = amount * price

    // Verifica se o resultado não é um número.
    if(isNaN(total)) {
      return alert("Por favor, digite o valor corretamente para converter.")
    }
    
    // Formatar o valor total.
    total = formatCurrencyBRL(total).replace("R$", "")
    result.textContent = `${total} Reais`

    // Aplica a classe que exibe o footer para mostrar o resultado.
    footer.classList.add("show-result")

  } catch (error) {
    // Remove a classe do footer removendo ele da tela.
    footer.classList.remove("show-result")

    console.log(error)
    alert("Não foi possivel converter. Tente novamente mais tarde.")
  }

}

/**
 * Formata um valor para o formato da moeda BRL.
 * @param {number} value Valor a ser formatado.
 * @returns Retorna o valor formatado.
 */
function formatCurrencyBRL(value){
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  })
}
