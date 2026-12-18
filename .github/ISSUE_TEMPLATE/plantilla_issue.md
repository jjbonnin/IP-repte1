---
name: "📌 Tasca de Programació (Calculadora SMX)"
about: "Plantilla oficial per al desenvolupament d'unitats, auditoria creuada i autoavaluació"
title: "[U_] Tasca: "
labels: ["programacio", "smx", "calculadora"]
assignees: ''
---

## 📌 1. Informació de la Tasca i Rols
- **Mòdul:** Programació (2n SMX) | **Projecte:** Calculadora JavaScript
- **Unitat assignada:** [ ] U1 (Entrada) | [ ] U2 (Aritmètica) | [ ] U3 (Càlcul/DOM) | [ ] U4 (Test Runner/Log)
- **Responsable (Desenvolupador):** @
- **Verificador (Auditor creuat):** @

---

### 📝 2. Fitxa de Requeriment i Especificació Tècnica
- **Fitxer principal a modificar:** `[ex: operar.js / dividirEntrada.js]`
- **Funcions a desenvolupar:** `[ex: operar(nombre1, operador, nombre2)]`
- **Errors a controlar:** `[ex: throw new RangeError() / throw new SyntaxError()]`

---

### 🧪 3. Pla de Proves del Verificador (Caixa Negra)
*El verificador dissenya el pla de proves abans que el responsable comenci a programar.*

| ID | Funció | Descripció | Tipus | Entrada | Esperat | Obtingut | OK? |
|----|--------|------------|-------|---------|---------|----------|-----|
| P1 | | Cas normal | Normal | | | | |
| P2 | | Cas límit | Límit | | | | |
| P3 | | Error esperat | Invàlid | | | | |

#### 🤖 Output de la Correcció Automàtica (GitHub Actions):
*(El bot de GitHub Actions enganxarà automàticament aquí el resum executat al servidor)*

---

### ✅ 4. Checklist de Conformitat de l'Alumne
- [ ] La funció té una sola responsabilitat i és petita (5-15 línies).
- [ ] Les dades viatgen exclusivament per paràmetres i `return` (sense variables globals).
- [ ] Es llancen els errors adequats amb `throw`.
- [ ] S'han superat el 100% de les proves automàtiques al GitHub Action.

---

### 👨‍🏫 5. Rúbrica de Qualificació Docent
*(Reservat per a la revisió del professor)*

| Criteri | Pes | Nota | Comentaris |
|---|---|---|---|
| **1. Desenvolupament de la unitat pròpia** | 20% | __ / 20 | |
| **2. Auditoria creuada com a verificador** | 20% | __ / 20 | |
| **3. Tractament d'errors (`throw` / `try-catch`)** | 10% | __ / 10 | |
| **4. Logging i depuració** | 10% | __ / 10 | |
| **5. Qualitat del codi i documentació JSDoc** | 5% | __ / 5 | |
| **6. Defensa oral individual** | 15% | __ / 15 | |

**Nota Final:** `___ / 100` | **Estat:** 🟢 Aprovat / 🔴 Cal revisar
