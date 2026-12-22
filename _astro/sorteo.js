/* Shows the raffle banner and links only while they are true, so nobody has to deploy on
   Christmas Eve to take them down. Loaded in the head, before first paint. pretor.css hides both
   by default, so with JS off a stale promo never shows. Dates are the ones in /sorteo/, points
   3.1 and 3.2, in Argentine time. After the raffle, delete this file and its .sorteo* rules. */
if (Date.now() < Date.parse("2026-12-24T00:00:00-03:00"))
  document.documentElement.classList.add("sorteo-abierto");
if (Date.now() < Date.parse("2026-12-25T00:00:00-03:00"))
  document.documentElement.classList.add("sorteo-vigente");
