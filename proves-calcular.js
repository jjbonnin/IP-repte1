// proves-calcular.js · Bateria de proves per a U3 (calcular)

const provesCalcular = [
  { id: "C1", descripcio: "càlcul complet de suma", entrada: "15 + 25", esperat: 40 },
  { id: "C2", descripcio: "càlcul complet de divisió", entrada: "50 / 4", esperat: 12.5 },
  { id: "C3", descripcio: "càlcul complet de mòdul", entrada: "14 % 5", esperat: 4 },
  { id: "C4", descripcio: "error de divisió per zero propagat", entrada: "10 / 0", error: "RangeError" },
  { id: "C5", descripcio: "error de sintaxi propagat", entrada: "abc * 2", error: "SyntaxError" }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { provesCalcular };
}
