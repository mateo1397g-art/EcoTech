// ==============================
// ANIMACIONES AL HACER SCROLL
// ==============================

const elementos = document.querySelectorAll(".oculto");


function mostrarElemento(){

    elementos.forEach(elemento=>{

        const posicion = elemento.getBoundingClientRect().top;

        const pantalla = window.innerHeight;


        if(posicion < pantalla - 100){

            elemento.classList.add("mostrar");

        }

    });

}


window.addEventListener("scroll", mostrarElemento);

mostrarElemento();



// ==============================
// MODO OSCURO
// ==============================


const botonModo = document.getElementById("modoOscuro");


if(botonModo){


    if(localStorage.getItem("modo") === "oscuro"){

        document.body.classList.add("dark");

        botonModo.textContent="☀️";

    }



    botonModo.addEventListener("click",()=>{


        document.body.classList.toggle("dark");


        if(document.body.classList.contains("dark")){


            botonModo.textContent="☀️";

            localStorage.setItem("modo","oscuro");


        }else{


            botonModo.textContent="🌙";

            localStorage.setItem("modo","claro");


        }


    });


}

// =====================================
//        ECOGARDEN AI
// =====================================


let crecimiento = 0;
let salud = 50;
let humedad = 50;
let energia = 50;

let puntos = 0;
let nivel = 1;

let plantada = false;


// ELEMENTOS

const planta = document.getElementById("planta");

const saludBarra = document.getElementById("salud");
const humedadBarra = document.getElementById("humedad");
const energiaBarra = document.getElementById("energia");

const mensaje = document.getElementById("mensaje");

const puntosTexto = document.getElementById("puntos");
const nivelTexto = document.getElementById("nivel");


// BOTONES

const botonSembrar = document.getElementById("sembrar");
const botonAgua = document.getElementById("agua");
const botonAbono = document.getElementById("abono");
const botonSolar = document.getElementById("solar");
const botonDron = document.getElementById("dronBoton");




// SEMBRAR

botonSembrar.addEventListener("click",()=>{


    if(!plantada){


        plantada = true;

        crecimiento = 10;

        puntos += 20;


        mensaje.textContent =
        "🌱 Semilla plantada correctamente";


        actualizarJuego();

    }

});




// REGAR

botonAgua.addEventListener("click",()=>{


    if(plantada){


        humedad += 20;

        crecimiento += 10;

        puntos += 10;


        if(humedad > 100){
            humedad = 100;
        }


        mensaje.textContent =
        "💧 Planta regada con tecnología inteligente";


        planta.classList.add("animar");


        setTimeout(()=>{

            planta.classList.remove("animar");

        },700);



        actualizarJuego();


    }else{


        mensaje.textContent =
        "⚠️ Primero debes sembrar una semilla";


    }


});





// ABONO

botonAbono.addEventListener("click",()=>{


    if(plantada){


        salud += 15;

        crecimiento += 15;

        puntos += 15;



        if(salud > 100){
            salud = 100;
        }



        mensaje.textContent =
        "🧪 Abono ecológico aplicado";


        actualizarJuego();

    }


});





// ENERGÍA SOLAR

botonSolar.addEventListener("click",()=>{


    if(plantada){


        energia += 15;

        crecimiento += 10;

        puntos += 20;



        if(energia > 100){
            energia = 100;
        }



        mensaje.textContent =
        "☀️ Energía solar generada";


        actualizarJuego();


    }


});





// DRON

botonDron.addEventListener("click",()=>{


    puntos += 25;


    mensaje.textContent =
    "🤖 Dron analizando la planta";


    actualizarJuego();


});







// ACTUALIZAR DATOS

function actualizarJuego(){


    if(crecimiento > 100){

        crecimiento = 100;

    }



    saludBarra.style.width =
    salud + "%";


    humedadBarra.style.width =
    humedad + "%";


    energiaBarra.style.width =
    energia + "%";



    puntosTexto.textContent =
    puntos;



    if(puntos >= 100){

        nivel = 2;

    }


    if(puntos >= 250){

        nivel = 3;

    }



    nivelTexto.textContent =
    nivel;



    crecimientoPlanta();


}


// CAMBIO DE PLANTA

function crecimientoPlanta(){


    if(crecimiento < 20){


        planta.innerHTML =
        `
        <img src="imagenes/semilla.png"
        style="width:100px">
        `;


    }



    else if(crecimiento < 50){


        planta.innerHTML =
        `
        <img src="imagenes/brote.png" style="width:220px">
        `;


        mensaje.textContent =
        "🌱 Tu planta está creciendo";


    }



    else if(crecimiento < 80){


        planta.innerHTML =
        `
        <img src="imagenes/planta.png" style="width:300px">
        `;


        mensaje.textContent =
        "🌿 Planta saludable";


    }



    else{


        let tamañoArbol = 300 + (crecimiento - 80) * 4;


        planta.innerHTML =
        `
        <img src="imagenes/arbol.png"
        style="width:${tamañoArbol}px">
        `;


        mensaje.textContent =
        "🌳 Tu árbol sigue creciendo y fortaleciendo el planeta";


    }


}