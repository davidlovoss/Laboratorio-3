const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function horario(hora){
    if (hora>=0 && hora<6){
        categoria = "a dormir"
    }else if (hora>=6 && hora<12){
        categoria = "Buenos dias"
    }else if (hora>=12 && hora<18){
        categoria = "Buenas tardes"
    }else if (hora>=18 && hora<=23){
        categoria = "Buenas noches"
    }else if(hora>=24 || hora<0){
        categoria = "Hora no valida"
    }
    return categoria
}

rl.question("Que horas son? hora militar: \n",(saludo)=>{
    let hora = Number(saludo);
    const imprimir = horario(hora)
    console.log(imprimir)
    rl.close();
})