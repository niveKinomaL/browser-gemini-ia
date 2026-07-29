# browser-gemini-ia

Helper pro **console do navegador** que manda texto/HTML pro Gemini.

## ⚠️ Segurança

**Nunca** coloque a API key neste repositório (ele é público).

Se a chave já vazou (chat, commit, print):

1. Revogue / gere outra em [Google AI Studio](https://aistudio.google.com/apikey) ou no console do Google Cloud
2. Use só `ia.setKey(...)` no **seu** navegador

## Uso rápido

No DevTools (Console) de qualquer site:

```js
const s = document.createElement("script");
s.src = "https://cdn.jsdelivr.net/gh/niveKinomaL/browser-gemini-ia@main/ia.js";
document.head.appendChild(s);
```

Depois:

```js
ia.setKey("SUA_CHAVE_AQUI"); // só local, nunca no GitHub
ia("Explique IA em poucas palavras");
// ou
ia.page();
```

## Arquivo local

```bash
npx serve .
```

```js
const s = document.createElement("script");
s.src = "http://localhost:3000/ia.js";
document.head.appendChild(s);
```
