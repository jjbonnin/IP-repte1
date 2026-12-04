name: Avaluació Repte 1 (MD1.1) + Peer Review (18 Alumnes)

on:
  pull_request:
    types: [opened, synchronize, reopened]

permissions:
  contents: read
  issues: read
  pull-requests: write

jobs:
  avaluar-i-assignar:
    runs-on: ubuntu-latest
    steps:
      - name: Descarregar codi del Pull Request
        uses: actions/checkout@v4

      - name: Configurar Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Obtenir respostes de l'Issue vinculat i executar autocorrecció
        uses: actions/github-script@v7
        id: correccio
        with:
          script: |
            const { execSync } = require('child_process');
            const fs = require('fs');

            // 1. Cerquem si el PR menciona un número d'Issue (ex: #1, Closes #5)
            const prBody = context.payload.pull_request.body || "";
            const matchIssue = prBody.match(/#(\d+)/);
            let issueBody = "";

            if (matchIssue) {
              const issueNumber = parseInt(matchIssue[1], 10);
              const { data: issue } = await github.rest.issues.get({
                owner: context.repo.owner,
                repo: context.repo.repo,
                issue_number: issueNumber
              });
              issueBody = issue.body || "";
            }

            // 2. Executem l'autocorrecció passant el text de l'Issue
            execSync('node .github/tests/autocorreccio-md1.test.js', {
              env: { ...process.env, ISSUE_BODY: issueBody },
              stdio: 'inherit'
            });

            const informe = fs.readFileSync('informe_auto.md', 'utf8');

            // 3. Assignació d'1 sol corrector entre iguals (18 alumnes, rotació +1)
            const autorPR = context.payload.pull_request.user.login;
            let missatgeCorrector = "Assigna manualment un company corrector.";

            if (fs.existsSync('alumnes.json')) {
              const alumnes = JSON.parse(fs.readFileSync('alumnes.json', 'utf8'));
              const idx = alumnes.findIndex(a => a.github.toLowerCase() === autorPR.toLowerCase());

              if (idx !== -1 && alumnes.length > 1) {
                const salt = 1; // Canvia a 2, 3... en propers reptes per no repetir mai parella
                const corrector = alumnes[(idx + salt) % alumnes.length];
                missatgeCorrector = `@${corrector.github} (${corrector.nom})`;

                try {
                  await github.rest.pulls.requestReviewers({
                    owner: context.repo.owner,
                    repo: context.repo.repo,
                    pull_number: context.issue.number,
                    reviewers: [corrector.github]
                  });
                } catch (e) {
                  console.log("No s'ha pogut assignar el reviewer automàticament:", e.message);
                }
              }
            }

            // 4. Publiquem el resultat de 60 pts + Rúbrica de 40 pts per al company
            const comentariFinal = `${informe}

            ---
            ### 👥 Correcció entre Iguals (Màxim: 40 punts)
            **Company corrector assignat (1 sol corrector):** ${missatgeCorrector}

            Revisa els fitxers pujats pel teu company i marca les caselles següents:
            - [ ] **1. Llegibilitat i estil MD1.1 (15 pts):** El codi té una instrucció per línia, acabada en \`;\`, sense línies excessivament llargues (>79 caràcters) i és fàcil de llegir.
            - [ ] **2. Comentaris i documentació (15 pts):** Cada fitxer explica clarament què fa amb \`//\` o \`/* ... */\`.
            - [ ] **3. Execució correcta al navegador (10 pts):** En obrir \`index.html\` i prémer \`F12\` (Consola), es veuen els missatges de \`console.log\` sense errors i els accents/caràcters catalans es llegeixen bé (\`UTF-8\`).

            **Nota Peer Review:** \`__ / 40 punts\`
            **NOTA FINAL REPTE 1 (Autocorrecció + Peer Review):** \`__ / 100 punts\`
            `;

            await github.rest.issues.createComment({
              owner: context.repo.owner,
              repo: context.repo.repo,
              issue_number: context.issue.number,
              body: comentariFinal
            });
