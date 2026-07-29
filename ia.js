/**
 * Browser console helper — Gemini
 *
 * Uso no console de qualquer página:
 *   const s = document.createElement("script");
 *   s.src = "https://cdn.jsdelivr.net/gh/niveKinomaL/browser-gemini-ia@main/ia.js";
 *   document.head.appendChild(s);
 *
 * Depois:
 *   ia.setKey("SUA_CHAVE");   // uma vez por sessão (não commitar a chave)
 *   ia("texto ou html");
 *   ia.page();                // manda o texto visível da página
 */
(function () {
  const MODEL =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent";

  const DEFAULT_PROMPT = `Veja essas questões e responda resumidamente no formato:
1 - A, 2 - C, ...
Me diga a resposta correta do código abaixo:

`;

  function getKey() {
    return (
      window.__GEMINI_API_KEY ||
      localStorage.getItem("GEMINI_API_KEY") ||
      ""
    );
  }

  async function ia(input, customPrompt) {
    const key = getKey();
    if (!key) {
      console.error(
        '[ia] Defina a chave: ia.setKey("SUA_CHAVE") — nunca coloque a chave no GitHub público.'
      );
      return;
    }

    const text =
      typeof input === "string"
        ? input
        : input?.outerHTML || String(input ?? "");

    const prompt = (customPrompt || DEFAULT_PROMPT) + text;

    const res = await fetch(MODEL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-goog-api-key": key,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      console.error("[ia] Erro da API:", data);
      return data;
    }

    const answer =
      data?.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ||
      "(sem texto)";

    console.log("%c[ia]", "color:#0a0;font-weight:bold", answer);
    return answer;
  }

  ia.setKey = function setKey(key) {
    window.__GEMINI_API_KEY = key;
    localStorage.setItem("GEMINI_API_KEY", key);
    console.log("[ia] Chave salva neste navegador (localStorage).");
  };

  ia.clearKey = function clearKey() {
    delete window.__GEMINI_API_KEY;
    localStorage.removeItem("GEMINI_API_KEY");
    console.log("[ia] Chave removida.");
  };

  ia.page = function page(customPrompt) {
    return ia(document.body.innerText, customPrompt);
  };

  ia.help = function help() {
    console.log(`
ia.setKey("SUA_CHAVE")  — define a API key (só no seu PC)
ia("html ou texto")     — envia pro Gemini com o prompt padrão
ia.page()               — envia o texto da página atual
ia.clearKey()           — apaga a chave salva
    `.trim());
  };

  window.ia = ia;
  console.log('[ia] pronto — rode ia.help() ou ia.setKey("...")');
})();
