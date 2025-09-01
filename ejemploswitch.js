const ps=require("prompt-sync");
const prompt=ps();

console.log('     Bienvenidos a mi calculadora ');
console.log('   ');
console.log(' 1. Sumar ');
console.log(' 2. Restar ');
console.log(' 3. Salir ');
let op;
let num1,num2,res;
console.log('Por favor ingrese una opción (1-2-3)');
op=parseInt(prompt());
switch(op){
    case 1:
        console.log('Usted ha elegido la opción de sumar, porfavor ingrese los 2 numeros');
        num1=parseFloat(prompt('Ingrese el primer numero: '));
        num2=parseFloat(prompt('Ingrese el segundo numero: '));
        res=num1+num2;
        console.log(`El resultado de la suma de los numeros ${num1} y ${num2} es: ${res}`);
        break; 
    case 2:
        break;
    case 3:
        break;
    default:
        break;
}


