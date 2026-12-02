"use strict";
const form = document.querySelector("#knowledge-check");
form.addEventListener("submit", function(event) {
 event.preventDefault();
 const selected = new FormData(form).get("answer");
 const feedback = document.querySelector("#feedback");
 feedback.textContent = selected === "isolate"
  ? "Correct. The working second port narrows the investigation to the original port or connection. It does not establish the exact cause. Verify normal operation and document the result."
  : "Try again. The mouse works in another port, so immediate replacement is not supported by the evidence. Consider what changed between the two attempts.";
});
