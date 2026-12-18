// calculadora.js · Unitat U3: Motor de Càlcul i Integració

let dividirEntradaFn = typeof dividirEntrada !== "undefined" ? dividirEntrada : null;
let operarFn = typeof operar !== "undefined" ? operar : null;

if (typeof require !== "undefined") {
  try {
    if (!dividirEntradaFn) dividirEntradaFn = require("./dividirEntrada.js").dividirEntrada;
    if (!operarFn) operarFn = require("./operar.js").operar;
  } catch (e) {
    // Entorn de navegador
  }
}

/**
 * Rep l'expressió completa en text, la valida, l'executa i en retorna el resultat.
 * @param {string} entrada - Expressió completa (ex: "8 / 2").
 * @returns {number} Resultat final de la calculadora.
 */
function calcular(entrada) {
  const fnDividir = dividirEntradaFn || dividirEntrada;
  const fnOperar = operarFn || operar;
  
  const parse = fnDividir(entrada);
  return fnOperar(parse.nombre1, parse.operador, parse.nombre2);
}

/**
 * Gestor d'esdeveniments per a la interfície HTML / DOM.
 */
function alPremerBoto() {
  const pantallainput = document.getElementById("pantalla-input");
  const pantallaResultat = document.getElementById("pantalla-resultat");
  const pantallaError = document.getElementById("pantalla-error");

  if (!pantallainput || !pantallaResultat || !pantallaError) return;

  pantallaError.textContent = "";

  try {
    const val = pantallainput.value;
    const res = calcular(val);
    pantallaResultat.textContent = res;
  } catch (err) {
    pantallaError.textContent = err.name + ": " + err.message;
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { calcular, alPremerBoto };
}
