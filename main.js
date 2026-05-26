'use strict'
//Importando a função getContatos do arquivo contatos.js
import { getContatos, postContato, putContato, deleteContato } from "./contatos.js"

//Cadastrando um novo contato
const novoContato = {
    "nome": "Arthur Lima atualizado",
    "celular": "11 7070-7070",
    "foto": "https://img.freepik.com/psd-gratuitas/renderizacao-3d-do-estilo-de-cabelo-para-o-design-do-avatar_23-2151869121.jpg",
    "email": "exemplo@gmail.com",
    "endereco": "Av. exemplo, 234",
    "cidade": "Cotia"
}
//console.log(await getContatos())
//console.log(await postContato(novoContato))
//console.log(await putContato(14, novoContato))
console.log(await deleteContato(26))