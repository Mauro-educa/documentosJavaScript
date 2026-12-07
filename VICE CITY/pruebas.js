fechaIndicada = new Date();


    let fecha = new Date();
    let mesActual = new Date(fecha.getFullYear(), fecha.getMonth(), 0);
    console.log(mesActual.getDate());
    diasDelMes=mesActual.getDate();
    let ultimoDia = new Date(fecha.getFullYear(), fecha.getMonth(),diasDelMes );
    console.log(ultimoDia);
    do {
        ultimoDia = new Date(fecha.getFullYear(), fecha.getMonth(), diasDelMes--);
        fechaAsignada = ultimoDia;
    } while (ultimoDia.getDay() != 6)
    console.log(fechaAsignada);
