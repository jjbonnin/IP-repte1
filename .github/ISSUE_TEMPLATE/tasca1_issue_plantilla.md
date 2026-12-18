---
name: "📌 Issue #1: Unitat d'Entrada (dividirEntrada.js)"
about: "Desenvolupament i verificació de la validació i divisió de l'entrada de text en JavaScript"
title: "[U1] Tasca #1: Unitat d'Entrada (dividirEntrada.js)"
labels: ["programacio", "smx", "unitat-1", "entrada"]
assignees: ''
---

## 📌 1. Descripció de la Tasca
**Mòdul:** Programació (2n SMX) | **Unitat:** U1 - Entrada i Validació  
**Responsable (Desenvolupador):** @  
**Verificador (Auditor Creuat):** @  

---

### 📝 2. Requeriment i Especificació Tècnica
- **Fitxer a modificar:** `dividirEntrada.js`
- **Funció principal:** `dividirEntrada(entrada)`
- **Expressió Regular de validació:** `/^\s*(-?\d+(?:\.\d+)?)\s*([+\-*/%])\s*(-?\d+(?:\.\d+)?)\s*$/`
- **Tècniques a utilitzar:** `trim()`, `match()`, `parseFloat()`
- **Gestió d'errors requerida:**
  - Llançar `throw new Error("Has cancel·lat l'operació")` si l'entrada és `null` (cancel·lat al `prompt`).
  - Llançar `throw new SyntaxError("L'expressió no és vàlida...")` si el text no compleix el patró `"nombre operador nombre"`.
- **Valor retornat:** Un objecte amb el format `{ nombre1, operador, nombre2 }`.

---

### 🧪 3. Pla de Proves del Verificador (Caixa Negra)
*El verificador dissenya la taula de proves a partir del requeriment abans de mirar el codi.*

| ID | Funció | Descripció | Tipus | Entrada | Esperat / Error | Obtingut | OK? |
|----|--------|------------|-------|---------|-----------------|----------|-----|
| D1 | dividirEntrada | Suma senzilla amb espais | Normal | `"7 + 3"` | `{ nombre1: 7, operador: "+", nombre2: 3 }` | | |
| D2 | dividirEntrada | Decimals i sense espais | Límit | `"3.5*2"` | `{ nombre1: 3.5, operador: "*", nombre2: 2 }` | | |
| D3 | dividirEntrada | Espais sobrants | Límit | `"  9   /  2 "` | `{ nombre1: 9, operador: "/", nombre2: 2 }` | | |
| D4 | dividirEntrada | Primer nombre negatiu | Límit | `"-7 % 3"` | `{ nombre1: -7, operador: "%", nombre2: 3 }` | | |
| D5 | dividirEntrada | Segon nombre negatiu | Límit | `"5 - -3"` | `{ nombre1: 5, operador: "-", nombre2: -3 }` | | |
| D6 | dividirEntrada | Dues operacions | Invàlid | `"1 + 2 + 3"` | `SyntaxError` | | |
| D7 | dividirEntrada | Text sense sentit | Invàlid | `"hola"` | `SyntaxError` | | |
| D8 | dividirEntrada | Text buit | Invàlid | `""` | `SyntaxError` | | |
| D9 | dividirEntrada | Cancel·lar el prompt | Invàlid | `null` | `Error` | | |

#### 🤖 Output de la Correcció Automàtica (GitHub Actions):
```text
(S'enganxa automàticament el log generat per l'Acció de GitHub)
```

---

### ✅ 4. Checklist de Comprovació Abans de Lliurar
- [ ] La funció rep l'entrada per paràmetre i retorna un objecte `{ nombre1, operador, nombre2 }`.
- [ ] No es toca la pàgina HTML ni el DOM des d'aquesta funció.
- [ ] Es fa servir `parseFloat()` per convertir els textos dels nombres a tipus `number`.
- [ ] Es llancen `SyntaxError` i `Error` segons el requeriment.
- [ ] Es superen el 100% de les proves automàtiques al servidor de GitHub.

---

### 👨‍🏫 5. Rúbrica de Qualificació Docent
- **Desenvolupament U1 (Requeriment i regex):** `__ / 20 pts`
- **Pla de proves del verificador:** `__ / 20 pts`
- **Tractament d'errors (`throw` i tipus):** `__ / 10 pts`
- **Qualitat de codi i comentaris JSDoc:** `__ / 5 pts`
- **Defensa oral individual:** `__ / 15 pts`

**Nota Final de la Tasca #1:** `___ / 100`  
**Estat:** 🟢 Aprovat / 🔴 Precisa correcció
