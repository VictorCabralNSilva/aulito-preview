"use strict";

const form = document.querySelector("#practice-form");
const controls = Object.fromEntries(
  ["save", "hint-button", "restart", "status", "hint", "history", "first", "review", "review-row"]
    .map((id) => [id, document.getElementById(id)])
);
const labels = { yes: "Sim", no: "Não", unsure: "Ainda não sei" };
let phase = "attempt";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (phase === "done") return;
  const answer = new FormData(form).get("answer");
  if (!Object.hasOwn(labels, answer)) return;

  if (phase === "attempt") {
    controls.first.textContent = labels[answer];
    controls.history.hidden = false;
    controls["hint-button"].hidden = false;
    controls.restart.hidden = false;
    controls.save.textContent = "Registrar revisão";
    controls.status.textContent = "Tentativa registrada. Você pode pedir uma pista ou revisar por conta própria.";
    phase = "review";
    return;
  }

  controls.review.textContent = labels[answer];
  controls["review-row"].hidden = false;
  controls["hint-button"].hidden = true;
  controls.save.hidden = true;
  form.querySelector("fieldset").disabled = true;
  controls.status.textContent = "Revisão registrada. Compare suas escolhas.";
  phase = "done";
  controls.restart.focus();
});

controls["hint-button"].addEventListener("click", () => {
  controls.hint.hidden = false;
  controls["hint-button"].hidden = true;
  controls.save.focus();
});

controls.restart.addEventListener("click", () => {
  phase = "attempt";
  form.reset();
  form.querySelector("fieldset").disabled = false;
  for (const id of ["history", "hint", "hint-button", "restart", "review-row"]) controls[id].hidden = true;
  for (const id of ["first", "review", "status"]) controls[id].textContent = "";
  controls.save.textContent = "Registrar tentativa";
  controls.save.hidden = false;
  form.querySelector("input").focus();
});
