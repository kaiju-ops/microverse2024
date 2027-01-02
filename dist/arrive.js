/* Runs in the <head> of every flavor page, before anything is drawn.
   When someone pulled past the end of another flavor page, this page's opening
   shot is already on their screen, so skip the loading screen and the intro.
   Its images come straight from the browser's cache (see _headers), so the new
   page draws the same picture at once. Do not add a view transition on top: in
   testing it flashed, and Safari can keep the old color behind the clock. */
(function () {
  try {
    var page = window.location.pathname.split("/").pop().replace(".html", "");
    var note = (sessionStorage.getItem("microbar:arrive") || "").split("|");
    sessionStorage.removeItem("microbar:arrive");
    if (note[0] !== page || Date.now() - note[1] > 15000) return;
    document.documentElement.classList.add("arrived");
    // This page's color from the very first moment, also behind the phone's clock
    document.documentElement.style.setProperty("--edge", note[2]);
    document.documentElement.style.setProperty("--edge-bottom", note[2]);
  } catch (error) { /* private browsing: the normal loading screen shows */ }
})();
