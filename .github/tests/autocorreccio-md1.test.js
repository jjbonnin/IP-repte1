const fs = require('fs');
const vm = require('vm');
const assert = require('assert');

let punts = 0;
const detall = [];

function comprovar(titol, valorPunts, fn) {
  try {
    fn();
    punts += valorPunts;
    detall.push(`- ✅ **${titol}** (+${valorPunts} pts)`);
  } catch (e) {
    detall.push(`- ❌ **${titol}** (0/${valorPunts} pts) → *${e.message}*`);
  }
}

// =========================================================================
// PART A: AUTOCORRECCIÓ DE LES PREGUNTES DE L'ISSUE (30 PUNTS)
// =========================================================================
const issueBody = process.env.ISSUE_BODY || "";

comprovar("Q1 (MD1.1): Comentaris multilínia /* ... */", 7, () => {
  assert.ok(issueBody.includes("/* al principi i */ al final"), "Resposta incorrecta o no trobada a l'Issue enllaçat.");
});

comprovar("Q2 (MD1.1): Declaració de codificació <meta charset=\"UTF-8\">", 7, () => {
  assert.ok(issueBody.includes('<meta charset="UTF-8">'), "Resposta incorrecta o no trobada a l'Issue enllaçat.");
});

comprovar("Q3 (MD1.1): Guia d'estil (una instrucció per línia, ';', màx 79 caràcters)", 8, () => {
  assert.ok(issueBody.includes("màxim 79 caràcters per línia"), "Resposta incorrecta o no trobada a l'Issue enllaçat.");
});

comprovar("Q4 (MD1.1): Instrucció console.log(\"Iniciant calculadora\");", 8, () => {
  const regexValid = /console\.log\(\s*["'`]Iniciant calculadora["'`]\s*\)\s*;?/;
  assert.ok(regexValid.test(issueBody), "No s'ha trobat la instrucció console.log(\"Iniciant calculadora\"); ben escrita.");
});

// =========================================================================
// PART B: VERIFICACIÓ DEL CODI PUJAT PEL REPOSITORI (30 PUNTS)
// =========================================================================
comprovar("Codi 1 (MD1.1): index.html inclou <meta charset=\"UTF-8\">", 5, () => {
  assert.ok(fs.existsSync('index.html'), "Falta el fitxer index.html");
  const html = fs.readFileSync('index.html', 'utf8');
  assert.ok(/<meta\s+charset=["']UTF-8["']\s*\/?>/i.test(html), "Falta l'etiqueta <meta charset=\"UTF-8\"> a index.html");
});

comprovar("Codi 2 (MD1.1): Els fitxers .js inclouen comentaris de documentació (// o /* */)", 5, () => {
  const fitxersJs = fs.readdirSync('.').filter(f => f.endsWith('.js'));
  assert.ok(fitxersJs.length > 0, "No s'ha trobat cap fitxer .js");
  const teComentaris = fitxersJs.every(f => {
    const contingut = fs.readFileSync(f, 'utf8');
    return contingut.includes('//') || contingut.includes('/*');
  });
  assert.ok(teComentaris, "Tots els fitxers .js han de contenir comentaris explicatius (// o /* */) segons MD1.1.");
});

comprovar("Codi 3 (MD1.1): Sintaxi JavaScript vàlida a tots els fitxers .js", 10, () => {
  const fitxersJs = fs.readdirSync('.').filter(f => f.endsWith('.js'));
  for (const f of fitxersJs) {
    const codi = fs.readFileSync(f, 'utf8');
    new vm.Script(codi, { filename: f });
  }
});

comprovar("Codi 4 (MD1.1 + Repte 1): log.js utilitza console.log amb cadenes de text", 10, () => {
  assert.ok(fs.existsSync('log.js'), "Falta el fitxer log.js");
  const codiLog = fs.readFileSync('log.js', 'utf8');
  assert.ok(codiLog.includes('console.log(') && codiLog.includes('"[LOG]'), "log.js ha d'utilitzar console.log amb la cadena \"[LOG] \"");
});

// =========================================================================
// GENERACIÓ DE L'INFORME
// =========================================================================
const sortida = [
  `### 🤖 Autocorrecció Automàtica (MD1.1 + Codi Base): **${punts} / 60 punts**`,
  ``,
  ...detall,
  ``,
  `> *Pendent: **40 punts** de la revisió del company corrector assignat (Nota final sobre **100 punts**).*`
].join('\n');

fs.writeFileSync('informe_auto.md', sortida);
console.log(sortida);
