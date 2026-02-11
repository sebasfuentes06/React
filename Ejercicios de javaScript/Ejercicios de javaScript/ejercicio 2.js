function terminaEnVocal(cadena) {
  return new Promise((resolve, reject) => {

    cadena = cadena.trim(); 

    let ultimaLetra = cadena[cadena.length - 1];

    if ("aeiouAEIOU".includes(ultimaLetra)) {
      resolve(ultimaLetra);
    } else {
      reject("el caracter no es una vocal");
    }
  });
}

const usuario = {
  nombre: "Carlos",
  edad: 30,
  direccion: {
    calle: "Calle Falsa",
    numero: 123,
    ciudad: "Springfield"
  },
  intereses: ["programación", "lectura", "ciclismo"]
};

const { nombre, edad } = usuario;
const { direccion: { calle, numero, ciudad } } = usuario;
const [interes1, interes2, interes3] = usuario.intereses;

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("Calle:", calle);
console.log("Número:", numero);
console.log("Ciudad:", ciudad);
console.log("Intereses:", interes1, ",", interes2, "y", interes3);

terminaEnVocal(nombre)
  .then((vocal) => console.log(nombre, "termina en vocal:", vocal))
  .catch((error) => console.log(nombre, "-", error));

terminaEnVocal(calle)
  .then((vocal) => console.log(calle, "termina en vocal:", vocal))
  .catch((error) => console.log(calle, "-", error));

terminaEnVocal(ciudad)
  .then((vocal) => console.log(ciudad, "termina en vocal:", vocal))
  .catch((error) => console.log(ciudad, "-", error));
