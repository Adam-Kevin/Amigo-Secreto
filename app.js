let amigos = [];

function adicionarAmigo(){
    let nome = document.getElementById('amigo').value;
    document.getElementById('amigo').value = '';
    if (nome === ''){
    alert ('digite um nome valido!');
    return;
}   
amigos.push(nome);
let lista = document.getElementById('listaAmigos');
lista.innerHTML = '';
for (let i = 0; i < amigos.length; i++){
    lista.innerHTML += "<li>" + amigos[i] + "</li>";
}
}
