"use strict";
const parts = {
 station: { title: "Control station", body: "The operator’s interface for sending commands and viewing available system information. It can include a handheld controller, display, or computer, depending on the system.", note: "The interface is one part of the UAS, not the entire system." },
 link: { title: "Command-and-control link", body: "The communications connection that supports command and control between the control station and aircraft. Think of it as the connection through which system elements exchange control information.", note: "A frozen camera image alone does not prove that the command-and-control link has failed." },
 aircraft: { title: "Aircraft", body: "The flying part of the system. This conceptual example uses a four-rotor aircraft. The aircraft includes its physical structure and onboard equipment; the exact configuration depends on the model.", note: "The aircraft is part of the UAS. It is not the entire UAS." }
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
 document.querySelector("#practice-feedback").textContent = button.dataset.choice === "observation" ? "Correct. You have identified the symptom without assuming its cause. A video symptom alone does not establish the state of the command-and-control link." : "That conclusion goes beyond the evidence. The scenario only establishes a frozen displayed image. Choose the statement that keeps observation separate from diagnosis.";
}));
const explanations = [
 {key:"q1", answer:"b", text:"A UAS includes the aircraft and the supporting equipment needed for its operation."},
 {key:"q2", answer:"a", text:"The control station provides an interface for commands and available system information."},
 {key:"q3", answer:"c", text:"The C2 link supports command-and-control communication between the control station and aircraft."},
 {key:"q4", answer:"b", text:"The frozen image is an observation. It does not, on its own, establish a failed component or the aircraft’s command response."}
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
 const summary = document.createElement("p");summary.textContent = correct === 4 ? "Learning target met in this practice check. Explain each element back in your own words to reinforce the lesson." : "Review the explanations, revisit the diagram, and submit again. Aim for four correct answers.";
 const list = document.createElement("ol");
 explanations.forEach(item => {const li = document.createElement("li"); const status = document.createElement("strong");status.textContent = data.get(item.key) === item.answer ? "Correct. " : "Review. ";li.append(status,document.createTextNode(item.text));list.append(li);});
 result.append(heading, summary, list);result.focus();
});
quiz.addEventListener("reset", () => { document.querySelector("#quiz-result").replaceChildren(); });
