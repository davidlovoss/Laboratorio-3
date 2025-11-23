const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function pagar(horas){
    if (horas==1){
        categoria = "El precio a pagar por su ticket de parqueo es de: $2.00"
    }else if (horas>=2 && horas<=4){
        categoria = "El precio a pagar por su ticket de parqueo es de: $4.00"
    }else if (horas>4){
        categoria = "El precio a pagar por su ticket de parqueo es de: $10.00"
    }else if(isNaN(horas) || horas<0)
        categoria = "Cantidad no valida"
    return categoria
}

rl.question("Ingrese la cantidad de horas en el estacionamiento:  \n",(parqueo)=>{
    let horas = Number(parqueo);
    const imprimir = pagar(horas)
    console.log(imprimir)
    rl.close();
})