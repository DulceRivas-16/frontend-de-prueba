let cajaNombre=document.getElementById("nombre")
let cajaContraseña=document.getElementById("contraseña")
let cajaFecha=document.getElementById("fecha")
let cajaCiudad=document.getElementById("ciudad")
let boton=document.getElementById("boton")
let empresa=document.getElementById("empresa")
let cargo=document.getElementById("cargo")

//Escuchando el evento de clic
boton.addEventListener("click",function(evento){
    evento.preventDefault()
    let datosFormulario={
        nombre:cajaNombre.value,
        contraseña:cajaContraseña.value,
        fecha:cajaFecha.value ,
        ciudad:cajaCiudad.value ,
        empresa:empresa.value,
        cargo  :cargo.value
    }
    let envio=JSON.stringify(datosFormulario)
    Swal.fire({
        title: "Buen trabajo!",
        text: "Te has registrado con exito",
        icon: "success"
    });
})