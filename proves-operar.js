// proves-operar.js · Bateria de proves per a U2 (operar)

const provesOperar = [
  { id: "O1", descripcio: "suma d'enters", nombre1: 7, operador: "+", nombre2: 3, esperat: 10 },
  { id: "O2", descripcio: "resta", nombre1: 10, operador: "-", nombre2: 4, esperat: 6 },
  { id: "O3", descripcio: "multiplicació decimal", nombre1: 3.5, operador: "*", nombre2: 2, esperat: 7 },
  { id: "O4", descripcio: "divisió decimal", nombre1: 9, operador: "/", nombre2: 2, esperat: 4.5 },
  { id: "O5", descripcio: "mòdul", nombre1: 10, operador: "%", nombre2: 3, esperat: 1 },
  { id: "O6", descripcio: "multiplicar per negatiu", nombre1: 4, operador: "*", nombre2: -3, esperat: -12 },
  { id: "O7", descripcio: "dividir entre zero", nombre1: 8, operador: "/", nombre2: 0, error: "RangeError" },
  { id: "O8", descripcio: "mòdul entre zero", nombre1: 8, operador: "%", nombre2: 0, error: "RangeError" },
  { id: "O9", descripcio: "operador desconegut", nombre1: 2, operador: "x", nombre2: 3, error: "Error" }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { provesOperar };
}
