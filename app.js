let amigos = [];

function adicionarAmigo() {
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '';

    let nome = document.getElementById('amigo').value.trim();
    document.getElementById('amigo').value = '';

    if (nome === '') {
        alert('Digite um nome válido!');
        return;
    }

    if (amigos.includes(nome)) {
        alert('Esse amigo já foi adicionado!');
        return;
    }

    amigos.push(nome);

    let lista = document.getElementById('listaAmigos');
    lista.style.display = 'block'; 
    lista.innerHTML = '';

    for (let i = 0; i < amigos.length; i++) {
        lista.innerHTML += "<li>" + amigos[i] + "</li>";
    }
}

function sortearAmigo() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para sortear!');
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let nomeSorteado = amigos[indice];

    document.getElementById('resultado').innerHTML = 'O amigo secreto é: ' + nomeSorteado;
    document.getElementById('listaAmigos').style.display = 'none'; 
}
