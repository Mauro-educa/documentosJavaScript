function validarDni(dni) {
    if (dni.slice(0, 8) > 99999999) {
        return false;
    }

    if (dni.slice(0, 8) > 99999999) {
        return false;
    }
}
function validarTelefono(telefono) {
    return /^[9,6][0-9]{2}\-[0-9]{3}\-[0-9]{3}$/.test(telefono);
}

function validarFecha(fecha) {
    console.log("nació el día " + fecha.getDate() +
        " del mes " + (fecha.getMonth() + 1) +
        " del año " + fecha.getFullYear());

    const hoy = new Date();

    // Fecha en la que cumple 18 años
    const cumple18 = new Date(
        fecha.getFullYear() + 18,
        fecha.getMonth(),
        fecha.getDate()
    );

    if (hoy >= cumple18) {
        console.log("es mayor de edad");
        return true;
    } else {
        console.log("es menor de edad");
        return false;
    }
}

// Formato estándar ISO (año-mes-día): 12 de junio de 2006
let [dia, mes, anio] = "12-06-2006".split("-").map(Number);
let fecha1 = new Date(anio, mes - 1, dia);
validarFecha(fecha1);

function codigo(nombre) {

   return nombre
        .replaceAll("a", "@")
        .replaceAll("e", "3")
        .replaceAll("o", "0");

}

function eliminarVocales(nombre) {

    nombre.foreach(letra => {
        if(letra=="a"){
            letra="";
        }
        else if(letra=="e"){
            letra="";
        }
        else if(letra=="i"){
            letra="";
        }
        else if(letra=="o"){
            letra="";
        }
        else if(letra=="u"){
            letra="";
        }
    })
}

function observacionMedica(texto){
    let arrPalabras=texto.trim().split(" ");
    return arrPalabras.length;
}

function aMayus(){
let arrDias=['lunes','martes','miercoles','jueves','viernes','sabado','domingo'];

// let arrDiasMayus=arrDias.map(dia=> dia= dia[0].toUpperCase() + dia.slice(1) );
let arrDiasMayus=arrDias.map(dia=> dia= dia[0].toUpperCase() + dia.slice(1) );
arrDiasMayus.forEach(dia=> console.log(dia) );
}

let a = " a e";
let e=a.replaceAll("a", "@");
console.log(e);

aMayus();