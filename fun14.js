const alumnos = [
  { nombre: "Juan", nota: 5 },
  { nombre: "Maria", nota: 9 },
  { nombre: "Pedro", nota: 7 }
];

alumnos.forEach(alumno => {
  console.log(`Alumno: ${alumno.nombre} - Nota: ${alumno.nota}`);
});