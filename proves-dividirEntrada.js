// proves-dividirEntrada.js · Bateria de proves per a U1 (dividirEntrada)

const provesDividirEntrada = [
  { id: "E1", descripcio: "entrada vàlida amb espais", entrada: "12 + 5", esperat: { nombre1: 12, operador: "+", nombre2: 5 } },
  { id: "E2", descripcio: "entrada amb decimals", entrada: "3.5 * 2.1", esperat: { nombre1: 3.5, operador: "*", nombre2: 2.1 } },
  { id: "E3", descripcio: "entrada amb nombre negatiu inicial", entrada: "-7 - 4", esperat: { nombre1: -7, operador: "-", nombre2: 4 } },
  { id: "E4", descripcio: "entrada sense espais", entrada: "8/2", esperat: { nombre1: 8, operador: "/", nombre2: 2 } },
  { id: "E5", descripcio: "entrada amb operador mòdul", entrada: "10 % 3", esperat: { nombre1: 10, operador: "%", nombre2: 3 } },
  { id: "E6", descripcio: "entrada buida", entrada: "", error: "Error" },
  { id: "E7", descripcio: "expressió invàlida amb text", entrada: "hola + 5", error: "SyntaxError" },
  { id: "E8", descripcio: "falta un operand", entrada: "5 +", error: "SyntaxError" }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { provesDividirEntrada };
}
