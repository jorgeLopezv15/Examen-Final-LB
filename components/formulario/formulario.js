export function header(){

    let div1 = document.createElement('div');
    div1.className = "cuadrado1"

    let div2 = document.createElement('input');
    div2.className = "cuadrado2"
    div1.appendChild(div2);

    let div3 = document.createElement('button');
    div3.textContent = "Agregar"
    div3.className = "boton"
    div1.appendChild(div3);
    div3.addEventListener('click', ()=>{
        div3.classList.add("verde");
        
    });

    return div1;
}