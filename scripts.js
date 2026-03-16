// Cotações do Dia
const USD = 5.23
const EUR = 5.32
const GBP = 6.08

//Obtendo elementos do formulário
const form = document.querySelector("form")
const amount = document.getElementById("amount")
const currency = document.getElementById("currency")
const footer = document.querySelector("main footer")
const description = document.getElementById("description")
const result = document.getElementById("result")

//Manipulando o input amount para receber apenas números
amount.addEventListener("input", () =>{
    const hasCharactersRegex = /\D+/g
    amount.value = amount.value.replace(hasCharactersRegex, "")
})

// Capturando o evento submit(enviar) do formulário
form.onsubmit = (event) => {
    event.preventDefault()

    switch (currency.value){
        case "USD":
            convertCurrency(amount.value,USD,"US$")
            break
        case "EUR":
            convertCurrency(amount.value,EUR,"€")
            break
        case "GBP":
            convertCurrency(amount.value,GBP,"£")
            break
    }
}

//Função para converter a moeda
function convertCurrency(amount,price,symbol){
    try {
        description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`

        let total = amount * price
        result.textContent = formatCurrencyBRL(total)

        footer.classList.add("show-result")
    } catch (error) {
        footer.classList.remove("show-result")
        console.log(error)
        alert("Não foi possível realizar o calculo")
    }
}

function formatCurrencyBRL(value){
    return Number(value).toLocaleString("pt-BR",{
        style: "currency",
        currency: "BRL"
    })

}