// ---------- Icons ----------
const PATHS = {
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    book: '<path d="M2 4h7a3 3 0 013 3v13a2 2 0 00-2-2H2z"/><path d="M22 4h-7a3 3 0 00-3 3v13a2 2 0 012-2h8z"/>',
    clipboard:
        '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h6"/>',
    calendar:
        '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    megaphone:
        '<path d="M3 11v3l12 5V6z"/><path d="M15 9a3 3 0 010 6M6 15l1 5h3l-1-4"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    file: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8z"/><path d="M14 3v5h5"/>',
    settings:
        '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    up: '<path d="M6 15l6-6 6 6"/>',
};
const icon = (n) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PATHS[n]}</svg>`;
document
    .querySelectorAll("[data-icon]")
    .forEach((el) => (el.innerHTML = icon(el.dataset.icon)));

// ---------- Data (in memory; replace with a backend later) ----------
const PROFESSOR = "Prof. Dela Cruz",
    YEAR = "AY 2026–2027";
const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const genCode = () =>
    Array.from(
        { length: 6 },
        () => CHARS[Math.floor(Math.random() * CHARS.length)],
    ).join(""); // placeholder class code

const exams = [
    {
        id: 1,
        title: "Midterm Examination",
        sections: [
            {
                title: "Multiple Choice",
                instructions: "Choose the best answer for each item.",
                questions: [
                    {
                        text: "Which of the following is a core principle of information security?",
                        type: "mc",
                        choices: [
                            "Confidentiality",
                            "Latency",
                            "Bandwidth",
                            "Resolution",
                        ],
                        correct: 0,
                        answer: "",
                    },
                ],
            },
            {
                title: "True or False",
                instructions:
                    "Choose TRUE if the statement is correct, otherwise FALSE.",
                questions: [
                    {
                        text: "A firewall can filter incoming and outgoing network traffic.",
                        type: "tf",
                        choices: ["TRUE", "FALSE"],
                        correct: 0,
                        answer: "",
                    },
                ],
            },
        ],
    },
    { id: 2, title: "Quiz #1", sections: [] },
    { id: 3, title: "Final Examination", sections: [] },
];
let nextExamId = 4;

const classes = [
    {
        name: "Information Security",
        section: "BSIT 3D",
        code: "IT 308",
        classCode: "K7X2QP",
        room: "Room 204",
        desc: "Explore information assurance principles, security controls, risk management, and the practices used to protect information systems.",
        assigned: [1],
        announcements: [
            {
                title: "Midterm Examination Schedule",
                message:
                    "The Midterm Examination will be available on December 15. Please review the posted coverage before starting.",
                posted: "December 11, 2026",
                examDate: "December 15, 2026",
            },
        ],
    },
    {
        name: "Class #2",
        section: "BSIT 2A",
        code: "IT 201",
        classCode: "M4R9TD",
        room: "Room 101",
        desc: "",
        assigned: [],
        announcements: [],
    },
];

const $ = (id) => document.getElementById(id);
const title = $("pageTitle");
const subtitle = $("pageSubtitle");
const content = $("pageContent");
const esc = (s) => {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
};
const examById = (id) => exams.find((e) => e.id === id);

function setActiveNav(view) {
    document
        .querySelectorAll(".nav-item[data-view]")
        .forEach((el) =>
            el.classList.toggle("active", el.dataset.view === view),
        );
}

// ---------- Views ----------
function showClasses() {
    setActiveNav("classes");
    title.textContent = "My Classes";
    subtitle.textContent = "View and manage your current sections";
    content.innerHTML =
        '<div class="cards">' +
        classes
            .map(
                (c, i) => `
    <div class="card" data-index="${i}">
    <div class="banner">${esc(c.name)}</div>
    <div class="body">
        <span>${icon("book")} ${esc(c.section)} · ${esc(c.code)}</span>
        <span>${icon("file")} Class Code: ${esc(c.classCode)}</span>
        <span>${icon("clipboard")} ${c.assigned.length} exam${c.assigned.length === 1 ? "" : "s"} assigned</span>
    </div>
    </div>`,
            )
            .join("") +
        "</div>";
    content
        .querySelectorAll(".card")
        .forEach((card) =>
            card.addEventListener("click", () =>
                showClass(+card.dataset.index),
            ),
        );
}

let currentClass = 0;
function showClass(i) {
    currentClass = i;
    const c = classes[i];
    setActiveNav("classes");
    content.innerHTML = `
    <a class="back" id="backBtn">${icon("back")} Back to My Classes</a>
    <div class="hero">
    <div class="hero-top"><div class="label">CLASS OVERVIEW</div><button class="btn small" id="settingsBtn">${icon("settings")} Settings</button></div>
    <h2>${esc(c.name)}</h2>
    ${c.desc ? `<p>${esc(c.desc)}</p>` : ""}
    <div class="meta">
        <span>${icon("book")} ${esc(c.section)} · ${esc(c.code)}</span>
        <span>${icon("user")} ${PROFESSOR}</span>
        <span>${icon("calendar")} ${YEAR}</span>
    </div>
    </div>
    <div class="grid2">
    <div class="stack">
        <section class="panel">
        <div class="head"><h3>${icon("clipboard")} Assigned Exams</h3><button class="btn primary small" id="assignBtn">+ Assign Exam</button></div>
        <p class="sub">Exams from your Exams tab that students in this class can take.</p>
        ${
            c.assigned.length
                ? c.assigned
                      .map((id) => {
                          const e = examById(id);
                          return `
            <div class="item">
            <div class="ic">${icon("clipboard")}</div>
            <div class="txt"><div class="row"><b>${esc(e.title)}</b></div><p>${esc(examInfo(e))}</p></div>
            <button class="btn small" data-remove="${id}">Remove</button>
            </div>`;
                      })
                      .join("")
                : '<p class="empty">No exams assigned yet.</p>'
        }
        </section>
        <section class="panel">
        <div class="head"><h3>${icon("megaphone")} Class Announcements</h3><button class="btn primary small" id="announceBtn">+ Add Announcement</button></div>
        <p class="sub">Remind students about scheduled exams.</p>
        ${
            c.announcements.length
                ? c.announcements
                      .map(
                          (a, n) => `
            <div class="item">
            <div class="ic">${icon("megaphone")}</div>
            <div class="txt">
                <div class="row"><b>${esc(a.title)}</b><span class="date">${esc(a.posted)}</span></div>
                ${a.message ? `<p>${esc(a.message)}</p>` : ""}
                <span class="due">Exam Date: ${esc(a.examDate)}</span>
            </div>
            <button class="btn small" data-delann="${n}">Delete</button>
            </div>`,
                      )
                      .join("")
                : '<p class="empty">No announcements yet.</p>'
        }
        </section>
    </div>
    <section class="panel">
        <h3>${icon("info")} Class Information</h3>
        <p class="sub">&nbsp;</p>
        <div class="infobox">
        <div><small>Instructor</small><b>${PROFESSOR}</b></div>
        <div><small>Academic Year</small><b>${YEAR}</b></div>
        <div><small>Section</small><b>${esc(c.section)}</b></div>
        <div><small>Room / Schedule</small><b>${esc(c.room || "—")}</b></div>
        <div><small>Class Code</small><b>${esc(c.classCode)}</b></div>
        </div>
    </section>
    </div>`;
    $("backBtn").addEventListener("click", showClasses);
    $("assignBtn").addEventListener("click", openAssign);
    $("settingsBtn").addEventListener("click", openSettings);
    $("announceBtn").addEventListener("click", openAnnounce);
    content.querySelectorAll("[data-delann]").forEach((b) =>
        b.addEventListener("click", () => {
            c.announcements.splice(+b.dataset.delann, 1);
            showClass(i);
        }),
    );
    content.querySelectorAll("[data-remove]").forEach((b) =>
        b.addEventListener("click", () => {
            c.assigned = c.assigned.filter((id) => id !== +b.dataset.remove);
            showClass(i);
        }),
    );
}

function showExams() {
    setActiveNav("exams");
    title.textContent = "Exams";
    subtitle.textContent = "Create and manage your exams";
    content.innerHTML = `
    <section class="panel">
    <h3>${icon("clipboard")} My Exams</h3>
    <p class="sub">Created exams can be assigned to a class from inside that class.</p>
    <div class="inline"><button class="btn primary" id="examAdd">Create Exam</button></div>
    ${
        exams.length
            ? exams
                  .map((e) => {
                      const n = classes.filter((c) =>
                          c.assigned.includes(e.id),
                      ).length;
                      return `
        <div class="item clickable" data-open="${e.id}">
            <div class="ic">${icon("clipboard")}</div>
            <div class="txt">
            <div class="row"><b>${esc(e.title)}</b><span class="date">Assigned to ${n} class${n === 1 ? "" : "es"}</span></div>
            <p>${esc(examInfo(e))}</p>
            </div>
        </div>`;
                  })
                  .join("")
            : '<p class="empty">No exams yet.</p>'
    }
    </section>`;
    $("examAdd").addEventListener("click", () => showExamBuilder(null));
    content
        .querySelectorAll("[data-open]")
        .forEach((el) =>
            el.addEventListener("click", () => showExamView(+el.dataset.open)),
        );
}

// ---------- Exam view (read-only, with an Edit button) ----------
function viewQuestionHtml(q, n) {
    const body =
        q.type === "id"
            ? `<div class="view-choice correct">Correct Answer: ${esc(q.answer)}</div>`
            : q.choices
                  .map(
                      (ch, ci) =>
                          `<div class="view-choice${q.correct === ci ? " correct" : ""}">${esc(ch)}${q.correct === ci ? " ✓" : ""}</div>`,
                  )
                  .join("");
    return `
    <div class="question">
    <div class="row"><b>Question ${n}</b><span class="due">${TYPES[q.type]}</span></div>
    <p class="qtext">${esc(q.text)}</p>
    ${body}
    </div>`;
}

function showExamView(id) {
    setActiveNav("exams");
    const e = examById(id);
    let n = 0; // running question number across all sections
    title.textContent = e.title;
    subtitle.textContent = examInfo(e);
    content.innerHTML = `
    <div class="exam-page">
    <div class="view-top">
        <a class="back" id="backBtn">${icon("back")} Back to Exams</a>
        <button class="btn primary" id="editExamBtn">Edit</button>
    </div>
    ${
        e.sections.length
            ? e.sections
                  .map(
                      (s, si) => `
        <section class="panel">
        <h3>SECTION ${si + 1}${s.title ? " - " + esc(s.title) : ""}</h3>
        <p class="sub">${esc(s.instructions)}</p>
        ${s.questions.length ? s.questions.map((q) => viewQuestionHtml(q, ++n)).join("") : '<p class="empty">No questions in this section.</p>'}
        </section>`,
                  )
                  .join("")
            : '<section class="panel"><p class="empty">This exam has no sections yet. Press Edit to add some.</p></section>'
    }
    </div>`;
    $("backBtn").addEventListener("click", showExams);
    $("editExamBtn").addEventListener("click", () => showExamBuilder(id));
}

// ---------- Exam builder (create / edit an exam) ----------
const TYPES = {
    mc: "Multiple Choice",
    tf: "True or False",
    id: "Identification",
};
const attr = (s) => esc(s).replace(/"/g, "&quot;");
let draft = null; // the exam being created/edited (a copy, so Cancel discards changes)
let builder = null; // the container element for the builder
let builderError = "";

function examInfo(e) {
    const items = e.sections.reduce((sum, s) => sum + s.questions.length, 0);
    return `${e.sections.length} section${e.sections.length === 1 ? "" : "s"} · ${items} item${items === 1 ? "" : "s"}`;
}

function defaultChoices(type) {
    if (type === "mc") return ["", "", "", ""]; // 4 empty choices, professor fills in the content
    if (type === "tf") return ["TRUE", "FALSE"]; // fixed choices
    return []; // identification uses a typed answer instead
}

function newQuestion(type = "mc") {
    return {
        text: "",
        type,
        choices: defaultChoices(type),
        correct: null,
        answer: "",
    };
}

function newSection() {
    return { title: "", instructions: "", questions: [newQuestion()] };
}

function showExamBuilder(examId) {
    setActiveNav("exams");
    const existing = examId ? examById(examId) : null;
    draft = existing
        ? JSON.parse(JSON.stringify(existing))
        : { id: null, title: "Untitled Exam", sections: [newSection()] };
    builderError = "";
    title.textContent = existing ? "Edit Exam" : "Create Exam";
    subtitle.textContent = "Add sections, then add questions to each section";
    content.innerHTML = '<div id="builder" class="exam-page"></div>';
    builder = $("builder");

    // typing in any text box updates the draft (no re-render, so the cursor stays put)
    builder.addEventListener("input", (e) => {
        const t = e.target,
            f = t.dataset.field;
        if (!f) return;
        const s = draft.sections[+t.dataset.s];
        const q = s && s.questions[+t.dataset.q];
        if (f === "title") draft.title = t.value;
        else if (f === "secTitle") s.title = t.value;
        else if (f === "secInstr") s.instructions = t.value;
        else if (f === "qText") q.text = t.value;
        else if (f === "choice") q.choices[+t.dataset.c] = t.value;
        else if (f === "answer") q.answer = t.value;
    });

    // dropdown + radio buttons
    builder.addEventListener("change", (e) => {
        const t = e.target,
            f = t.dataset.field;
        const q = draft.sections[+t.dataset.s]?.questions[+t.dataset.q];
        if (f === "qType") {
            q.type = t.value;
            q.choices = defaultChoices(q.type);
            q.correct = null;
            renderBuilder();
        } else if (f === "correct") {
            q.correct = +t.dataset.c;
        }
    });

    // buttons (add / delete / save / cancel)
    builder.addEventListener("click", (e) => {
        const t = e.target.closest("[data-act]");
        if (!t) return;
        const act = t.dataset.act;
        const s = draft.sections[+t.dataset.s];
        const q = s && s.questions[+t.dataset.q];
        if (act === "cancel")
            return draft.id ? showExamView(draft.id) : showExams();
        if (act === "save") return saveExam();
        if (act === "addSection") draft.sections.push(newSection());
        else if (act === "delSection") draft.sections.splice(+t.dataset.s, 1);
        else if (act === "addQuestion") s.questions.push(newQuestion());
        else if (act === "delQuestion") s.questions.splice(+t.dataset.q, 1);
        else if (act === "addChoice") q.choices.push("");
        else if (act === "delChoice") {
            const c = +t.dataset.c;
            q.choices.splice(c, 1);
            if (q.correct === c) q.correct = null;
            else if (q.correct > c) q.correct--;
        }
        renderBuilder();
    });

    renderBuilder();
}

function questionHtml(q, si, qi, n) {
    const d = `data-s="${si}" data-q="${qi}"`;
    let body = "";
    if (q.type === "id") {
        body = `<div class="field"><label>Correct Answer:</label><input data-field="answer" ${d} value="${attr(q.answer)}" placeholder="Type the correct answer"></div>`;
    } else {
        body =
            `<p class="hint" style="margin-bottom:10px">Select the circle next to the correct answer.</p>` +
            q.choices
                .map(
                    (ch, ci) => `
        <div class="choice">
        <input type="radio" name="c-${si}-${qi}" data-field="correct" ${d} data-c="${ci}" ${q.correct === ci ? "checked" : ""}>
        ${
            q.type === "tf"
                ? `<span class="tf">${esc(ch)}</span>`
                : `<div class="field"><input data-field="choice" ${d} data-c="${ci}" value="${attr(ch)}" placeholder="Choice ${ci + 1}"></div>
            <button class="btn small" data-act="delChoice" ${d} data-c="${ci}">✕</button>`
        }
        </div>`,
                )
                .join("") +
            (q.type === "mc"
                ? `<button class="btn small" data-act="addChoice" ${d}>+ Add Choice</button>`
                : "");
    }
    return `
    <div class="question">
    <div class="row">
        <b>Question ${n}</b>
        <div class="qtools">
        <div class="field">
            <select data-field="qType" ${d}>
            ${Object.entries(TYPES)
                .map(
                    ([k, v]) =>
                        `<option value="${k}" ${q.type === k ? "selected" : ""}>${v}</option>`,
                )
                .join("")}
            </select>
        </div>
        <button class="btn small" data-act="delQuestion" ${d}>Delete</button>
        </div>
    </div>
    <div class="field"><textarea data-field="qText" ${d} rows="2" placeholder="Write your question">${esc(q.text)}</textarea></div>
    ${body}
    </div>`;
}

function renderBuilder() {
    const y = window.scrollY;
    let n = 0; // running question number across all sections
    builder.innerHTML = `
    ${builderError ? `<div class="error-banner">${esc(builderError)}</div>` : ""}
    <section class="panel">
    <div class="field">
        <label>Exam Title:</label>
        <input class="title-input" data-field="title" value="${attr(draft.title)}" placeholder="Exam Title">
    </div>
    </section>
    ${draft.sections
        .map(
            (s, si) => `
    <section class="panel">
        <div class="head"><h3>SECTION ${si + 1}</h3><button class="btn small" data-act="delSection" data-s="${si}">Delete Section</button></div>
        <p class="sub"></p>
        <div class="field"><label>Section Title / Exam Type:</label><input data-field="secTitle" data-s="${si}" value="${attr(s.title)}" placeholder="e.g. Multiple Choice"></div>
        <div class="field"><label>Instructions:</label><textarea data-field="secInstr" data-s="${si}" rows="2" placeholder="e.g. Choose the best answer for each item.">${esc(s.instructions)}</textarea></div>
        ${s.questions.map((q, qi) => questionHtml(q, si, qi, ++n)).join("")}
        <button class="btn small" data-act="addQuestion" data-s="${si}">+ Add Question</button>
    </section>`,
        )
        .join("")}
    <div class="builder-actions">
    <button class="btn" data-act="addSection">+ Add Section</button>
    <div class="btn-group">
        <button class="btn" data-act="cancel">Cancel</button>
        <button class="btn primary" data-act="save">Save Exam</button>
    </div>
    </div>`;
    window.scrollTo(0, y);
}

function validateDraft() {
    if (!draft.title.trim()) return "Please enter an exam title.";
    let n = 0;
    for (const [si, s] of draft.sections.entries()) {
        for (const q of s.questions) {
            n++;
            const where = `Section ${si + 1}, Question ${n}: `;
            if (!q.text.trim()) return where + "write the question.";
            if (q.type === "id") {
                if (!q.answer.trim()) return where + "type the correct answer.";
                continue;
            }
            if (q.choices.length < 2) return where + "add at least 2 choices.";
            if (q.choices.some((c) => !c.trim()))
                return where + "fill in every choice.";
            if (q.correct === null) return where + "select the correct answer.";
        }
    }
    return n ? "" : "Add at least one question.";
}

function saveExam() {
    builderError = validateDraft();
    if (builderError) {
        renderBuilder();
        window.scrollTo(0, 0);
        return;
    }
    draft.title = draft.title.trim();
    if (draft.id) exams[exams.findIndex((e) => e.id === draft.id)] = draft;
    else {
        draft.id = nextExamId++;
        exams.push(draft);
    }
    showExamView(draft.id);
}

// function showCreateClass() {
//     setActiveNav("");
//     title.textContent = "Create Class";
//     subtitle.textContent = "Create a New Class";
//     content.innerHTML = `
//     <div class="form">
//     <div class="field"><label>Name:</label><input id="fName" placeholder="e.g. Information Security"><div class="error">Required</div></div>
//     <div class="field"><label>Course Code:</label><input id="fCode" placeholder="e.g. IT 308"><div class="error">Required</div></div>
//     <div class="field"><label>Section:</label><input id="fSection" placeholder="e.g. BSIT 3D"><div class="error">Required</div></div>
//     <div class="field"><label>Room / Schedule:</label><input id="fRoom" placeholder="Optional"></div>
//     <div class="field wide"><label>Description:</label><textarea id="fDesc" rows="3" placeholder="Optional"></textarea></div>
//     <div class="form-actions"><span class="hint">A class code is generated automatically when you save.</span><div class="btn-group"><button class="btn" id="cancelCreate">Cancel</button><button class="btn primary" id="saveBtn">Save</button></div></div>
//     </div>`;
//     $("cancelCreate").addEventListener("click", showClasses);
//     $("saveBtn").addEventListener("click", () => {
//         let valid = true;
//         ["fName", "fCode", "fSection"].forEach((id) => {
//             const empty = !$(id).value.trim();
//             $(id).parentElement.classList.toggle("invalid", empty);
//             if (empty) valid = false;
//         });
//         if (valid) $("confirmModal").classList.add("open");
//     });
// }

// ---------- Events ----------
document
    .querySelectorAll(".nav-item[data-view]")
    .forEach((el) =>
        el.addEventListener("click", () =>
            el.dataset.view === "classes" ? showClasses() : showExams(),
        ),
    );
$("createBtn").addEventListener("click", () => {
    console.log("Create button clicked!");
    $("createClassModal").classList.add("open");
});

// Account (bottom-left)
$("accountBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    $("accountMenu").classList.toggle("open");
});
document.addEventListener("click", (e) => {
    if (!$("accountMenu").contains(e.target))
        $("accountMenu").classList.remove("open");
});
$("logoutBtn").addEventListener("click", () => {
    $("logoutModal").classList.add("open");
    $("logoutConfirm").addEventListener("click", () => {
        $("logoutModal").classList.remove("open");
        window.location.href = "../src/login/login.html";
    })
});

// Save class flow
$("createCancel").addEventListener("click", () => {
    $("createClassModal").classList.remove("open");
});

$("createSave").addEventListener("click", () => {
    $("confirmModal").classList.add("open");
});

$("confirmCancel").addEventListener("click", () => {
    $("confirmModal").classList.remove("open");
});

$("confirmSave").addEventListener("click", () => {
    classes.push({
        name: $("cName").value.trim(),
        code: $("cCode").value.trim(),
        section: $("cSection").value.trim(),
        room: $("cRoom").value.trim(),
        desc: $("cDesc").value.trim(),
        classCode: genCode(),
        assigned: [],
        announcements: [],
    });

    $("confirmModal").classList.remove("open");
    $("createClassModal").classList.remove("open");

    $("savedModal").classList.add("open");
});

$("savedOk").addEventListener("click", () => {
    $("savedModal").classList.remove("open");
    showClasses();
});

// $("createSave").addEventListener("click", () => {
//     // $("confirmModal").classList.add("open");

//     $("confirmSave").addEventListener("click", () => {
//         classes.push({
//             name: $("cName").value.trim(),
//             code: $("cCode").value.trim(),
//             section: $("cSection").value.trim(),
//             room: $("cRoom").value.trim(),
//             desc: $("cDesc").value.trim(),
//             classCode: genCode(),
//             assigned: [],
//             announcements: [],
//         });

//         $("createClassModal").classList.remove("open");
//         $("savedModal").classList.add("open");
//     });
//     $("confirmCancel").addEventListener("click", () => {
//         $("confirmModal").classList.remove("open");
//     });
// });
// $("savedOk").addEventListener("click", () => {
//     $("savedModal").classList.remove("open");
//     showClasses();
// });

// Class settings flow (edit class info)
function openSettings() {
    const c = classes[currentClass];
    $("sName").value = c.name;
    $("sCode").value = c.code;
    $("sSection").value = c.section;
    $("sRoom").value = c.room || "";
    $("sDesc").value = c.desc || "";
    document
        .querySelectorAll("#settingsModal .field")
        .forEach((f) => f.classList.remove("invalid"));
    $("settingsModal").classList.add("open");
}
$("settingsCancel").addEventListener("click", () =>
    $("settingsModal").classList.remove("open"),
);
$("settingsSave").addEventListener("click", () => {
    let valid = true;
    ["sName", "sCode", "sSection"].forEach((id) => {
        const empty = !$(id).value.trim();
        $(id).parentElement.classList.toggle("invalid", empty);
        if (empty) valid = false;
    });
    if (!valid) return;
    Object.assign(classes[currentClass], {
        name: $("sName").value.trim(),
        code: $("sCode").value.trim(),
        section: $("sSection").value.trim(),
        room: $("sRoom").value.trim(),
        desc: $("sDesc").value.trim(),
    });
    $("settingsModal").classList.remove("open");
    showClass(currentClass);
});

// Announcement flow (exam reminders)
const fmtDate = (d) =>
    d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
    });
function openAnnounce() {
    ["aTitle", "aDate", "aMsg"].forEach((id) => ($(id).value = ""));
    document
        .querySelectorAll("#announceModal .field")
        .forEach((f) => f.classList.remove("invalid"));
    $("announceModal").classList.add("open");
}
$("announceCancel").addEventListener("click", () =>
    $("announceModal").classList.remove("open"),
);
$("announcePost").addEventListener("click", () => {
    let valid = true;
    ["aTitle", "aDate"].forEach((id) => {
        const empty = !$(id).value.trim();
        $(id).parentElement.classList.toggle("invalid", empty);
        if (empty) valid = false;
    });
    if (!valid) return;
    classes[currentClass].announcements.unshift({
        title: $("aTitle").value.trim(),
        message: $("aMsg").value.trim(),
        examDate: fmtDate(new Date($("aDate").value + "T00:00:00")),
        posted: fmtDate(new Date()),
    });
    $("announceModal").classList.remove("open");
    showClass(currentClass);
});

// Assign exam flow
function openAssign() {
    const c = classes[currentClass];
    const available = exams.filter((e) => !c.assigned.includes(e.id));
    $("assignSelect").innerHTML = available
        .map((e) => `<option value="${e.id}">${esc(e.title)}</option>`)
        .join("");
    $("assignField").style.display = available.length ? "block" : "none";
    $("assignConfirm").disabled = !available.length;
    $("assignMsg").textContent = available.length
        ? "Choose an exam from your Exams tab to assign to this class."
        : "No unassigned exams left. Create more in the Exams tab.";
    $("assignModal").classList.add("open");
}
$("assignCancel").addEventListener("click", () =>
    $("assignModal").classList.remove("open"),
);
$("assignConfirm").addEventListener("click", () => {
    classes[currentClass].assigned.push(+$("assignSelect").value);
    $("assignModal").classList.remove("open");
    showClass(currentClass);
});

showClasses();
