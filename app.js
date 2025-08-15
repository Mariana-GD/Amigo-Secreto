// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

const inputNombre = document.querySelector(".input-name");
const listaAmigos = document.querySelector(".name-list");
const resultado = document.querySelector(".result-list");

const amigos = [];

const actualziarValores = () => {
    if (amigos.length != 0) {
        const hijo = document.querySelector(".listaAmigos");

        if (hijo) {
            hijo.remove();
        }
        
        const li = document.createElement("LI");

        li.textContent = amigos
        li.className = "listaAmigos"

        listaAmigos.appendChild(li);
    }
}

const agregarAmigo = (e) => {
    console.log("amigo")
    e.preventDefault;
    const nombre = inputNombre.value;

    if (nombre.length == 0) {
        alert("Escribe un nombre valido");
    }else {
        amigos.push(nombre);
        actualziarValores();
    }

}

const sortearAmigo = (e) => {
    e.preventDefault;
    const max = amigos.length;
    const amigoSecreto = Math.floor(Math.random() * max);

    resultado.innerHTML = `Tu amigo secreto es: ${amigos[amigoSecreto]}`
}
