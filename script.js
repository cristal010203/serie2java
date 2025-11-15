let precio=25;
let descuento=0;
let precioFinal=0;
let descuentoFinal

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function calcularPorcentaje(){
    if($descuento>=0 && $descuento<=100){
        $precioFinal= $precio-($precio*$descuento/100);
        $descuentoFinal= ($precio*descuento/100);
        asignarTextoElemento('p','El valor total es',$precioFinal)
    }else{
        asignarTextoElemento('descuento invalido')
        return 1;
    }
    asignarTextoElemento('p','EEl precio final es: ',$precioFinal)
    asignarTextoElemento('p','El descuento aplicado es',$descuentoFinal)

    return 0;
    
}

