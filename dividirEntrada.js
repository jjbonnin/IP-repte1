// dividirEntrada.js · Unitat U1: Processament i Validació d'Entrada

/**
 * Rep una cadena de text (ex: "7.5 + 3") i la divideix en nombre1, operador i nombre2.
 * @param {string} entrada - L'expressió introduïda per l'usuari.
 * @returns {{nombre1: number, operador: string, nombre2: number}}
 * @throws {Error} Si l'entrada és nul·la o buida.
 * @throws {SyntaxError} Si l'expressió no té un format vàlid.
 */
function dividirEntrada(entrada) {
  if (entrada === null || entrada === undefined || String(entrada).trim() === "") {
    throw new Error("L'entrada no pot estar buida");
  }

  const textNet = String(entrada).trim();
  // Expressió regular per capturar [nombre1] [operador] [nombre2]
  const regex = /^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/%])\s*(-?\d+(?:\.\d+)?)\s*$/;
  const match = textNet.match(regex);

  if (!match) {
    throw new SyntaxError("Expressió matemàtica invàlida: " + textNet);
  }

  const nombre1 = parseFloat(match[1]);
  const operador = match[2];
  const nombre2 = parseFloat(match[3]);

  return { nombre1, operador, nombre2 };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { dividirEntrada };
}
