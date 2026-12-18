// test-runner-ci.js · Executador automàtic per a GitHub Actions

const { dividirEntrada } = require('./dividirEntrada.js');
const { operar } = require('./operar.js');
const { calcular } = require('./calculadora.js');

const { provesDividirEntrada } = require('./proves-dividirEntrada.js');
const { provesOperar } = require('./proves-operar.js');
const { provesCalcular } = require('./proves-calcular.js');

function avaluarBateria(nomUnitat, funcioExecutora, llistaProves) {
  console.log(`\n=== 🧪 AVALUANT: ${nomUnitat} ===`);
  let superades = 0;

  for (const prova of llistaProves) {
    let OK = false;
    let obtingut;

    try {
      obtingut = funcioExecutora(prova);
      OK = (prova.error === undefined && JSON.stringify(obtingut) === JSON.stringify(prova.esperat));
    } catch (err) {
      obtingut = err.name;
      OK = (prova.error === err.name);
    }

    if (OK) {
      superades++;
      console.log(`  ✅ [OK] ${prova.id} - ${prova.descripcio}`);
    } else {
      const esperatText = prova.error !== undefined ? `Error: ${prova.error}` : JSON.stringify(prova.esperat);
      console.log(`  ❌ [ERROR] ${prova.id} - ${prova.descripcio}`);
      console.log(`      ↳ FEEDBACK: Esperat -> ${esperatText} | Obtingut -> ${JSON.stringify(obtingut)}`);
    }
  }

  return { superades, total: llistaProves.length };
}

function executarAvaluacioGlobal() {
  console.log("==================================================");
  console.log("🤖 GITHUB ACTIONS: CORRECCIÓ AUTOMÀTICA SMX");
  console.log("==================================================");

  let r1 = avaluarBateria("U1 - Entrada (dividirEntrada)", p => dividirEntrada(p.entrada), provesDividirEntrada);
  let r2 = avaluarBateria("U2 - Aritmètica (operar)", p => operar(p.nombre1, p.operador, p.nombre2), provesOperar);
  let r3 = avaluarBateria("U3 - Càlcul (calcular)", p => calcular(p.entrada), provesCalcular);

  let totalPassades = r1.superades + r2.superades + r3.superades;
  let totalProves = r1.total + r2.total + r3.total;
  let notaFinal = ((totalPassades / totalProves) * 100).toFixed(1);

  console.log("\n--------------------------------------------------");
  console.log(`📊 TOTAL PROVES SUPERADES: ${totalPassades} / ${totalProves}`);
  console.log(`⭐ PUNTUACIÓ AUTOMÀTICA GLOBAL: ${notaFinal} / 100 pts`);
  console.log("==================================================\n");

  if (totalPassades < totalProves) {
    process.exit(1);
  }
}

executarAvaluacioGlobal();
