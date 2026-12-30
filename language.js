// Shows the page in the language of the browser, unless the visitor has chosen another one.
// The links of the switch end in ?lang=, so they work even when the browser saves nothing.
{
  const page = document.documentElement.lang;
  const chosen = new URLSearchParams(location.search).get("lang");
  let saved;
  try {
    if (chosen === page) {
      localStorage.setItem("language", chosen);
      history.replaceState(null, "", location.pathname + location.hash);
    }
    saved = localStorage.getItem("language");
  } catch {
    // Without storage the choice counts for this visit only.
  }
  const languages = navigator.languages.map((language) => language.split("-")[0]);
  const wanted = chosen ?? saved ?? languages.find((language) => language === "de" || language === "en");
  // Only the English page is the entrance. Whoever opens the German address gets German.
  if (page === "en" && wanted === "de") {
    location.replace("de/index.html" + location.hash);
  }
}
