/* =====================================
   CONVERSOR DE MONEDA
===================================== */

/*
   IMPORTANTE:
   Estas son cotizaciones de ejemplo.
   Podés cambiarlas fácilmente según
   las cotizaciones que quieras utilizar.
*/

const COTIZACION_DOLAR = 1538.46;
const COTIZACION_EURO = 1800;


/* Elementos del HTML */

const pesosInput = document.getElementById("pesos");
const convertirBtn = document.getElementById("convertirBtn");

const dolaresResultado = document.getElementById("dolares");
const eurosResultado = document.getElementById("euros");


/* Función para convertir */

function convertirMoneda() {

    const pesos = Number(pesosInput.value);

    if (pesos <= 0 || isNaN(pesos)) {

        dolaresResultado.textContent = "0.00";
        eurosResultado.textContent = "0.00";

        return;
    }


    const dolares = pesos / COTIZACION_DOLAR;
    const euros = pesos / COTIZACION_EURO;


    dolaresResultado.textContent =
        dolares.toFixed(2) + " US$";

    eurosResultado.textContent =
        euros.toFixed(2) + " €";
}


/* Al tocar el botón */

convertirBtn.addEventListener("click", convertirMoneda);


/* También permite convertir presionando Enter */

pesosInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        convertirMoneda();
    }

});



/* =====================================
   PIZARRÓN DE NOTAS
===================================== */

const agregarNotaBtn =
    document.getElementById("agregarNotaBtn");

const modal =
    document.getElementById("modal");

const cerrarModal =
    document.getElementById("cerrarModal");

const guardarNota =
    document.getElementById("guardarNota");

const tituloNota =
    document.getElementById("tituloNota");

const textoNota =
    document.getElementById("textoNota");

const notesContainer =
    document.getElementById("notesContainer");



/* =====================================
   ABRIR MODAL
===================================== */

agregarNotaBtn.addEventListener("click", function() {

    modal.classList.remove("hidden");

    tituloNota.focus();

});



/* =====================================
   CERRAR MODAL
===================================== */

cerrarModal.addEventListener("click", function() {

    cerrarVentana();

});


/* Cerrar haciendo click fuera de la ventana */

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        cerrarVentana();
    }

});


function cerrarVentana() {

    modal.classList.add("hidden");

    tituloNota.value = "";
    textoNota.value = "";

}



/* =====================================
   AGREGAR NOTA
===================================== */

guardarNota.addEventListener("click", function() {

    const titulo = tituloNota.value.trim();
    const texto = textoNota.value.trim();


    if (titulo === "" || texto === "") {

        alert("Completá el título y el contenido de la nota.");

        return;
    }


    crearNota(titulo, texto);

    guardarNotas();

    cerrarVentana();

});



/* =====================================
   CREAR NOTA VISUALMENTE
===================================== */

function crearNota(titulo, texto) {

    const nota = document.createElement("div");

    nota.classList.add("note");


    /*
       Usamos textContent en vez de innerHTML
       para que el texto ingresado por el usuario
       no pueda interpretar código HTML.
    */

    const tituloElemento =
        document.createElement("h3");

    tituloElemento.textContent = titulo;


    const textoElemento =
        document.createElement("p");

    textoElemento.textContent = texto;


    /* Botón para eliminar */

    const eliminarBtn =
        document.createElement("button");

    eliminarBtn.classList.add("delete-note");

    eliminarBtn.textContent = "×";

    eliminarBtn.title = "Eliminar nota";


    eliminarBtn.addEventListener("click", function() {

        nota.remove();

        guardarNotas();

    });


    nota.appendChild(tituloElemento);
    nota.appendChild(textoElemento);
    nota.appendChild(eliminarBtn);

    notesContainer.appendChild(nota);

}



/* =====================================
   GUARDAR NOTAS EN EL NAVEGADOR
===================================== */

function guardarNotas() {

    const notas = [];

    const todasLasNotas =
        document.querySelectorAll(".note");


    todasLasNotas.forEach(function(nota) {

        const titulo =
            nota.querySelector("h3").textContent;

        const texto =
            nota.querySelector("p").textContent;

        notas.push({
            titulo: titulo,
            texto: texto
        });

    });


    localStorage.setItem(
        "misNotas",
        JSON.stringify(notas)
    );

}



/* =====================================
   CARGAR NOTAS AL ABRIR LA PÁGINA
===================================== */

function cargarNotas() {

    const notasGuardadas =
        localStorage.getItem("misNotas");


    if (!notasGuardadas) {
        return;
    }


    const notas =
        JSON.parse(notasGuardadas);


    notas.forEach(function(nota) {

        crearNota(
            nota.titulo,
            nota.texto
        );

    });

}


/* Ejecutar al iniciar */

cargarNotas();