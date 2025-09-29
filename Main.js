import { header } from "./components/formulario/formulario.js";
import { nav } from "./components/Tarea/tarea.js";
function seccion(){

    let seccion = document.createElement('div');
    seccion.className = "seccionn"

    seccion.appendChild(header());  
     

    seccion.appendChild(nav());


    return seccion
}

document.body.appendChild(seccion());