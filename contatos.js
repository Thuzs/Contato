const URL = 'https://bakcend-fecaf-render.onrender.com/contatos'

//Mostrar todos os contatos
export async function getContatos() {
    //Recebendo os dados do servidor
    const response = await fetch(URL)
    //Criando um erro caso a API não estiver ok, estamos somente criando uma mensagem de erro
    if(!response.ok) throw new Error('Erro ao buscar contatos')
    //Só vem para essa linha se a condicional não for verdade
    return response.json()
    /*
    Outra forma de fazer
    if(!response.ok)
        throw new Error('Erro ao buscar contatos')
    else
        return response.json()
    */
}

//Cadastrar um novo contato
export async function postContato(contato) {
    const options = {
        method: 'POST',
        //O tipo de cabeçalho que está sendo utilizado
        headers: {
            'Content-Type': 'application/json'
        },
        /*
        JSON.stringify(...)
            Os computadores e servidores conversam muito bem usando texto simples, e o JSON (JavaScript Object Notation) é o formato padrão para isso.

        O problema: O seu objeto contato no JavaScript é uma estrutura viva na memória do computador. O servidor não consegue "ler" esse objeto diretamente do seu código.

        A solução: O método .stringify() transforma esse objeto (ou array) em uma string (um texto puro).
        */
        body:JSON.stringify(contato)
    }
    //Solicitação de dados do servidor com essas opções
    const response = await fetch(URL, options)
    if(!response.ok) throw new Error('Erro ao criar um novo contato')
    //Só vem para essa linha se a condicional não for verdade
    return response.json()
}

//Editar um contato existente
export async function putContato(id, contato) {
    const options = {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(contato)
    }
    //Buscar o contato pelo id dentro do servidor
    const response = await fetch(`${URL}/${id}`, options)
    if(!response.ok) throw new Error('Erro ao atualizar o contato')
    //Só vem para essa linha se a condicional não for verdade
    return response.json()
}

//Deletar um contato
export async function deleteContato(id) {
    const options = {
        method: 'DELETE'
    }
    const response = await fetch(`${URL}/${id}`, options)
    if(!response.ok) throw new Error('Erro ao deletar o contato')
    //Só vem para essa linha se a condicional não for verdade
    return response.json()
}