const baseDatos1 = ['Canada', 'EUA', 'Mexico', 'Ecuador', 'Brazil', 'Argentina', 'Uruguay'];
const baseDatos2 = ['Japón', 'Irán', 'Corea del Sur', 'Alemania', 'Croacia', 'España', 'Inglaterra'];

function encontrado(pais) {
  console.log(pais + " encontrado");
}

function busquedaBaseDatos2(pais, callback) {
  if (baseDatos2.includes(pais)) {
    callback(pais);
  } else {
    console.log(pais + " no encontrado");
  }
}

function busquedaBaseDatos1(pais, callback) {
  if (baseDatos1.includes(pais)) {
    callback(pais);
  } else {
    busquedaBaseDatos2(pais, callback);
  }
}

busquedaBaseDatos1("Argentina", encontrado);
busquedaBaseDatos1("España", encontrado);
busquedaBaseDatos1("Chile", encontrado);
busquedaBaseDatos2("Japón", encontrado);
busquedaBaseDatos2("Argentina", encontrado);