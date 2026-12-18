// operar.js · Unitat U2: Lògica Aritmètica Bàsica

/**
 * Realitza l'operació matemàtica entre dos nombres segons l'operador especificat.
 * @param {number} nombre1 - Primer operand.
 * @param {string} operador - Operador aritmètic (+, -, *, /, %).
 * @param {number} nombre2 - Segon operand.
 * @returns {number} Resultat de l'operació.
 * @throws {RangeError} Si es divideix o es calcula el mòdul per zero.
 * @throws {Error} Si l'operador és desconegut.
 */
function operar(nombre1, operador, nombre2) {
  let resultat;

  if (operador === "+") {
    resultat = nombre1 + nombre2;
  } else if (operador === "-") {
    resultat = nombre1 - nombre2;
  } else if (operador === "*") {
    resultat = nombre1 * nombre2;
  } else if (operador === "/") {
    if (nombre2 === 0) {
      throw new RangeError("No es pot dividir entre zero");
    }
    resultat = nombre1 / nombre2;
  } else if (operador === "%") {
    if (nombre2 === 0) {
      throw new RangeError("No es pot calcular el mòdul entre zero");
    }
    resultat = nombre1 % nombre2;
  } else {
    throw new Error("Operador desconegut: " + operador);
  }

  return resultat;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { operar };
}
