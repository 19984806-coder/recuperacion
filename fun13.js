const alumnos = [
  { nombre: "Juan", nota: 5 },
  { nombre: "Maria", nota: 9 },
  { nombre: "Pedro", nota: 7 }
];

const aprobado = alumnos.find(alumno => alumno.nota >= 6);

console.log(aprobado);