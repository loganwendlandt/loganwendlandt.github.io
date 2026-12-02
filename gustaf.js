"use strict";
const parts = {
 family: { title: "Family name: Carl-Gustaf", body: "Use the manufacturer’s spelling, Carl-Gustaf, in formal course titles and reference lists. Informal wording such as ‘Gustav rocket’ is less precise.", note: "Consistent names help learners find the correct reference material." },
 classification: { title: "Classification: recoilless rifle", body: "Saab identifies Carl-Gustaf as a reusable 84 mm recoilless rifle. A rocket launcher and a recoilless rifle are different classifications; calling this system a ‘rocket’ is not precise terminology.", note: "Use the published system classification rather than inferring it from appearance or a nickname." },
 model: { title: "Model: M4", body: "M4 identifies a model in the Carl-Gustaf family. The family name and model designation answer different questions: which system, and which version?", note: "A shared family name does not establish that every model has identical procedures." }
};
document.querySelectorAll("[data-part]").forEach(button => button.addEventListener("click", () => {
 document.querySelectorAll("[data-part]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
 const part = parts[button.dataset.part];
 const panel = document.querySelector("#part-panel");
 panel.querySelector("h3").textContent = part.title;
 panel.querySelector("p").textContent = part.body;
 panel.querySelector(".remember").replaceChildren(Object.assign(document.createElement("strong"), {textContent: "Remember: "}), document.createTextNode(part.note));
}));
document.querySelectorAll("[data-choice]").forEach(button => button.addEventListener("click", () => {
 document.querySelectorAll("[data-choice]").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
 document.querySelector("#practice-feedback").textContent = button.dataset.choice === "correct" ? "Correct. The revised title uses the family name, keeps model references specific, and removes an unsupported qualification claim." : "Review the claim as well as the name. Familiarization does not demonstrate practical qualification or authorize operation.";
}));
const explanations = [
 {key:"q1", answer:"b", text:"Carl-Gustaf is identified as a reusable 84 mm recoilless rifle system."},
 {key:"q2", answer:"a", text:"M4 is a model designation within the Carl-Gustaf family, not a qualification."},
 {key:"q3", answer:"c", text:"This module checks terminology and recognition. It does not establish practical competence or authorization."},
 {key:"q4", answer:"b", text:"Loading, firing, targeting, and ammunition-handling procedures are deliberately omitted for operational security (OPSEC)."}
];
const quiz = document.querySelector("#uas-quiz");
quiz.addEventListener("submit", event => {
 event.preventDefault();
 if (!quiz.reportValidity()) return;
 const data = new FormData(quiz);
 const correct = explanations.filter(item => data.get(item.key) === item.answer).length;
 const result = document.querySelector("#quiz-result");
 result.replaceChildren();
 const heading = document.createElement("h3");heading.textContent = `${correct} of 4 correct`;
 const summary = document.createElement("p");summary.textContent = correct === 4 ? "Learning target met in this practice check. Explain the system name, classification, and model distinction in your own words." : "Review the explanations, revisit the terminology, and submit again. Aim for four correct answers.";
 const list = document.createElement("ol");
 explanations.forEach(item => {const li = document.createElement("li"); const status = document.createElement("strong");status.textContent = data.get(item.key) === item.answer ? "Correct. " : "Review. ";li.append(status,document.createTextNode(item.text));list.append(li);});
 result.append(heading, summary, list);result.focus();
});
quiz.addEventListener("reset", () => { document.querySelector("#quiz-result").replaceChildren(); });
