const botonCorreo = document.getElementById("envioCorreo")
function enviarCorreo(evento) {
    const email = document.getElementById("email");
    if (!email.value.includes("@")){
        evento.preventDefault();
        alert("Pon una direccion correcta");
    }
    else {
        alert("Direccion enviada con exito")
    }
}
botonCorreo.addEventListener("click",enviarCorreo)