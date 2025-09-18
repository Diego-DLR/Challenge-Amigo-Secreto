//! El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let listaAmigos = [];
let amigo;
//! Funcion para limpiar el input cada vez que se ingresa un valor valido
function limpiarCaja() {
    document.getElementById("amigo").value = "";
}

//! Boton añadir
function agregarAmigo() {
    //* Añade los valores a la lista y limpia el input cada vez que se da click en el boton
    amigo = document.getElementById("amigo").value;
    if (amigo === ""){
        alert("Por favor inserte un nombre");
    } else {
        listaAmigos.push(amigo);
        limpiarCaja();
    }
    //* limpiar y muestra la lista en pantalla
    let ulAmigos = document.getElementById("listaAmigos");
    ulAmigos.innerHTML = "";

    for (let i = 0; i < listaAmigos.length; i++){
        let liAmigos = document.createElement("li");
        liAmigos.textContent = listaAmigos[i];
        ulAmigos.appendChild(liAmigos);
    }    
}


//! Boton Sortear Amigo
function sortearAmigo() {
    if (listaAmigos.length === 0){
        alert("Por favor ingrese el nombre de sus amigos");
    } else {
        let amigoSorteado = Math.floor(Math.random() * listaAmigos.length); 
        console.log(listaAmigos[amigoSorteado]);
        
        const resultado = document.getElementById("resultado");
        resultado.innerHTML = (`El amigo sorteado es: ${listaAmigos[amigoSorteado]}`);
        document.getElementById("listaAmigos").style.display = "none";
    }
}