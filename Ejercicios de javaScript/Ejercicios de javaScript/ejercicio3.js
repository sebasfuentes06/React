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

const { nombre } = usuario;
const { direccion: { ciudad } } = usuario;
const [primerInteres] = usuario.intereses;

console.log("Nombre del usuario:", nombre);
console.log("Ciudad:", ciudad);
console.log("Primer interés:", primerInteres);


const empleadosJSON = `
[
  {
    "nombre": "Ana",
    "puesto": "Desarrolladora",
    "salario": 50000
  },
  {
    "nombre": "Luis",
    "puesto": "Diseñador",
    "salario": 40000
  },
  {
    "nombre": "María",
    "puesto": "Gerente",
    "salario": 60000
  }
]
`;

const empleados = JSON.parse(empleadosJSON);

empleados.forEach(({ nombre, puesto, salario }) => {
  console.log("Nombre:", nombre);
  console.log("Puesto:", puesto);
  console.log("Salario:", salario);
  console.log("----------------");
});
