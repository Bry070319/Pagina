const ps=require("prompt-sync");
const prompt=ps();

let op, num1,num2,res,nombre;

do{
console.log('       Bienvenidos ');
console.log(' ');
console.log(' A. Ingrese su nombre');
console.log(' B. Sumar');
console.log(' C. Restar');
console.log(' S. Salir');
console.log(' ');
console.log(' Ingrese una opcion:');
op=prompt();
op=op.toUpperCase();
    switch(op){
        case 'A':
            nombre=prompt('Ingrese su nombre: ');
            console.log(`Hola mucho gusto ${nombre}`);
           
            break;
        case 'B':
            console.log('Usted ha elegido sumar');

         break;
        case 'C':
            break;
        case 'S':
            break;
        default:

            break;
    }
}while(op!=='S');

console.log('Gracias por ocupar mi menú');