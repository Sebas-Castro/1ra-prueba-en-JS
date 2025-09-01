console.log("Hola!")
console.log("Bienvenidos al III bimestre")
let nombre = "Sebastián"
console.log ("Hola, "+nombre)
let num1 = parseInt(prompt("Ingresa un numero"))
let num2 = parseInt(prompt("Ingresa otro numero"))
let suma = num1+num2
let resta = num1-num2
let multiplicación = num1*num2
console.log ("El primer numero es: "+num1)
console.log ("El segundo numero es: "+num2)
console.log ("La suma es: "+suma)
console.log ("La resta es: "+resta)
console.log ("La multiplicacion es: "+multiplicación)
let numeroA = 431
let numeroB = 745
let operacion = (numeroA + 2)*numeroB
console.log ("El resultado de la operacion es "+operacion)
let edad = prompt("Ingresa tu edad")
console.log ("Tienes "+edad+" años")
if (edad >= 18){
    console.log ("Eres mayor de edad!!! Puedes pasar")
}else{
    console.log ("Eres menor de edad; Lo siento no puedes pasar :(")
}
let contraseña = prompt("Ingresa la contraseña")
console.log ("La contraseña ingresada fue "+contraseña)
if (contraseña == "pazybien"){
    console.log ("Acceso otorgado")
}else {
console.log ("Acceso denegado")
}
let nota1 = parseInt(prompt("Ingresa la nota 1"))
let nota2 = parseInt(prompt("Ingresa la nota 2"))
let nota3 = parseInt(prompt("Ingresa la nota 3"))
let promedio = (nota1+nota2+nota3)/3
console.log ("El promedio es "+promedio)
if (promedio > 13){console.log("Aprobaste")}else{console.log("Desaprobaste")}
console.log("Nota 1 es "+nota1)
console.log("Nota 2 es "+nota2)
console.log("Nota 3 es "+nota3)