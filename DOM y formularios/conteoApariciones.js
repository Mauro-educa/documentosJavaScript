const arrayElementos = [3, 2, 3, 1, 5, 7, 3];
let apariciones = new Map();
arrayElementos.forEach(element => {
    if (apariciones.get(element)) {
        let valor=apariciones.get(element);
        valor++;
        apariciones.set(element,valor);
    } else {
        apariciones.set(element, 1);
    }
});
let mayor=0;
let masApariciones="";
apariciones.forEach((valor,i) => {
    if (valor > mayor) {
        mayor = valor;
        masApariciones = i;
    }
});
console.log(`el num ${masApariciones} ha aparecido ${mayor}`);