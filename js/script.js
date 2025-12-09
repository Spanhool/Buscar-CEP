async function BuscarCep() {
    const inputElement = document.querySelector('input')
    const input = inputElement.value
    const url = 'https://viacep.com.br/ws/' + input + '/json/'

    try {
        const respose = await fetch(url)
        const data = await respose.json()
            if (data.erro) {
                document.getElementById('resultado').textContent = 'CEP não encontrato'
            } else {
                document.getElementById('resultado').innerHTML =
                '<b> Estado: </b>' + data.estado + '<br>' 
                +'<b> Cidade: </b>' + data.localidade + '<br>'
                +'<b> Bairro: </b>' + data.bairro + '<br>'
                +'<b> Rua: </b>' + data.logradouro + '<br>'     
            }
    } catch(error) {
        console.error("Erro na API", error)
        resultado.textContent = "Erro ao buscar CEP"
    }
    
    inputElement.value = ''
}