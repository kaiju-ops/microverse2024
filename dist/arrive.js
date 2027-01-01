/* Runs in the <head> of every flavor page, before anything is drawn.
   When someone pulled past the end of another flavor page, this page's opening
   shot is already on their screen, so skip the loading screen and the intro. */
(function () {
  var arrived = false;
  try {
    var page = window.location.pathname.split("/").pop().replace(".html", "");
    var note = (sessionStorage.getItem("microbar:arrive") || "").split("|");
    sessionStorage.removeItem("microbar:arrive");
    arrived = note[0] === page && Date.now() - note[1] < 15000;
  } catch (error) { /* private browsing: the normal loading screen shows */ }
  if (arrived) document.documentElement.classList.add("arrived");

  // Blend the two pages only for a pull, never for ordinary links
  window.addEventListener("pagereveal", function (event) {
    var blend = event.viewTransition;
    if (!blend) return;
    [blend.ready, blend.finished, blend.updateCallbackDone].forEach(function (step) {
      if (step) step.catch(function () {}); // skipping is expected, not an error
    });
    if (!arrived) blend.skipTransition();
  });
})();
