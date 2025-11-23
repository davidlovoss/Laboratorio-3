const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function sumar(a,b) {
    return a+b
}

function restar(a,b){
    return a-b
}

function multiplicar(a,b){
    return a*b
}

function dividir(a,b){
    if(b==0){
        console.log("No se puede dividir entre cero")
        return a
    }
    return a/b
}

function calculadora() {
    rl.question("Ingrese el primer numero: \n",(numero1)=> {
        rl.question("Ingrese el segundo numero: \n",(numero2)=> {
            rl.question("Que operacion desea hacer? \nsuma, resta, multiplicacion o division?\n",(operacion) =>{
                let dato1 = parseFloat(numero1)
                let dato2 = parseFloat(numero2)
            switch(operacion.toLowerCase()){
                case 'suma':
                    resultado = sumar(dato1,dato2)
                    break
                case 'resta':
                    resultado = restar(dato1,dato2)
                    break
                case 'multiplicacion':
                    resultado = multiplicar(dato1,dato2)
                    break
                case 'division':
                    resultado = dividir(dato1,dato2)
                    break
                default:
                    console.log("Operacion no valida")
                }
                console.log(resultado)
            rl.question("Deseas continuar o salir de la calculadora?", (paso2)=>{
                if(paso2.toLowerCase()==='continuar'){
                    calculadora()
                }else {
                    rl.close()
            }})
            })
    })
})
}

let resultado = 0

calculadora();