const ps=require("prompt-sync");
const prompt=ps(); 

var nombre,apellido,num1,num2,num3,promedio;
nombre=prompt("Ingrese su nombre: ");
apellido=prompt("Ingrese su apellido: ");
num1=parseFloat(prompt("Ingrese la nota 1: "));
num2=parseFloat(prompt("Ingrese la nota 2: "));
num3=parseFloat(prompt("Ingrese la nota 3: "));
promedio=(num1+num2+num3)/3;
if(promedio>=7.5){
    console.log("El alumno "+nombre+" "+apellido+" ha aprobado con un promedio de: "+promedio);
}
else{
    console.log("El alumno "+nombre+" "+apellido+" ha reprobado con un promedio de: "+promedio);
}