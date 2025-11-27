let forma = document.getElementById("forma");
let operandoA = 0
let operandoB = 0
let resultado = 0;

const sumar = ()=>{
    operandoA = parseFloat(forma["operandoA"].value);
    operandoB = parseFloat(forma["operandoB"].value);
    resultado = operandoA + operandoB;
    console.log(resultado);
    if(isNaN(resultado)){
        resultado = "La operacion no se puede realizar";
    }
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

const restar = ()=>{
    operandoA = parseFloat(forma["operandoA"].value);
    operandoB = parseFloat(forma["operandoB"].value);
    resultado = operandoA - operandoB;
    console.log(resultado);
    if(isNaN(resultado)){
        resultado = "La operacion no se puede realizar";
    }
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}
const multiplicar = ()=>{
    operandoA = parseFloat(forma["operandoA"].value);
    operandoB = parseFloat(forma["operandoB"].value);
    resultado = operandoA * operandoB;
    console.log(resultado);
    if(isNaN(resultado)){
        resultado = "La operacion no se puede realizar";
    }
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}
const dividir = ()=>{
    operandoA = parseFloat(forma["operandoA"].value);
    operandoB = parseFloat(forma["operandoB"].value);
    resultado = operandoA / operandoB;
    console.log(resultado);
    if(isNaN(resultado)){
        resultado = "La operacion no se puede realizar";
    }
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}