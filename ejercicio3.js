const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function ticket(edad){
    if (edad>=0 && edad<12){
        categoria = "El precio a pagar por su ticket es de: $3.00"
    }else if (edad>=12 && edad<=59){
        categoria = "El precio a pagar por su ticket es de: $5.00"
    }else if (edad>60){
        categoria = "El precio a pagar por su ticket es de: $2.50"
    }else if(isNaN(edad) || edad<0)
        categoria = "Edad no valida"
    return categoria
}

rl.question("Ingrese su edad para la compra de boletos al cine:  \n",(precios)=>{
    let edad = Number(precios);
    const imprimir = ticket(edad)
    console.log(imprimir)
    rl.close();
})