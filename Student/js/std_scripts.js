/* =========================================================
   ExamiGuard Student Portal - Frontend Draft
   ---------------------------------------------------------
   All sample content in this file is static demonstration
   data. Replace BRAND_CONFIG when the final identity is set.
   No backend requests are made by this prototype.
   ========================================================= */

/* 1. BRAND SETTINGS
   Update these values when the product name or logo is final.
   Set logoUrl to an image path/URL to use an image instead of
   the Lucide icon. Leave it empty to use icon.
*/
const BRAND_CONFIG = {
    name: "ExamiGuard",
    tagline: "Secure. Examine. Excel.",
    icon: "shield-check",
    logoUrl: "",
};

/* 2. STATIC STUDENT PROFILE */
const DEFAULT_PROFILE = {
    firstName: "Juan",
    lastName: "Dela Cruz",
    program: "BSIT",
    section: "Section 3D",
    studentId: "2024-0001",
};

/* 3. STATIC CLASS DATA
   status: active | archived
*/
const CLASS_DATA = [
    {
        id: "information-security",
        name: "Information Security and Assurance I",
        code: "IT 108",
        program: "BSIT 3D",
        instructor: "Prof. Santos",
        academicYear: "AY 2026–2027",
        status: "active",
        assessmentCount: 3,
        studentCount: 28,
        addedOrder: 6,
        description:
            "Explore information assurance principles, security controls, risk management, and the practices used to protect information systems.",
        announcements: [
            {
                title: "Midterm Examination Schedule",
                message:
                    "The Midterm Examination will be available on December 15. Please review the posted coverage before starting.",
                date: "December 11, 2026",
                type: "important",
            },
            {
                title: "Review Materials Posted",
                message:
                    "The review materials for access control and information security principles are now available.",
                date: "December 8, 2026",
                type: "info",
            },
        ],
        assessments: [
            {
                title: "Midterm Examination",
                type: "Examination",
                schedule: "December 15, 2026 · 9:00 AM",
                duration: "90 minutes",
                points: "60 points",
                status: "Available",
            },
            {
                title: "Security Fundamentals Quiz",
                type: "Quiz",
                schedule: "December 3, 2026 · 10:00 AM",
                duration: "30 minutes",
                points: "20 points",
                status: "Completed",
                score: 18,
                maxScore: 20,
            },
            {
                title: "Risk Management Test",
                type: "Test",
                schedule: "December 1, 2026 · 1:00 PM",
                duration: "45 minutes",
                points: "40 points",
                status: "Completed",
                score: 34,
                maxScore: 40,
            },
        ],
    },
    {
        id: "integrative-programming",
        name: "Integrative Programming and Technologies",
        code: "IT 203",
        program: "BSIT 3D",
        instructor: "Prof. Reyes",
        academicYear: "AY 2026–2027",
        status: "active",
        assessmentCount: 2,
        studentCount: 30,
        addedOrder: 5,
        description:
            "Apply programming concepts and integrate technologies to develop functional software solutions.",
        announcements: [
            {
                title: "Practical Assessment Reminder",
                message:
                    "The practical assessment will cover the integration activities discussed in the latest laboratory sessions.",
                date: "December 10, 2026",
                type: "important",
            },
            {
                title: "Laboratory Instructions",
                message:
                    "Please review the laboratory instructions and prepare your development environment before the next activity.",
                date: "December 6, 2026",
                type: "info",
            },
        ],
        assessments: [
            {
                title: "Practical Assessment 2",
                type: "Practical",
                schedule: "December 16, 2026 · 1:00 PM",
                duration: "60 minutes",
                points: "50 points",
                status: "Available",
            },
            {
                title: "Programming Concepts Quiz",
                type: "Quiz",
                schedule: "December 4, 2026 · 10:00 AM",
                duration: "30 minutes",
                points: "25 points",
                status: "Completed",
                score: 22,
                maxScore: 25,
            },
        ],
    },
    {
        id: "database-management",
        name: "Database Management",
        code: "IT 205",
        program: "BSIT 3D",
        instructor: "Prof. Bautista",
        academicYear: "AY 2026–2027",
        status: "active",
        assessmentCount: 3,
        studentCount: 29,
        addedOrder: 4,
        description:
            "Study relational database design, normalization, SQL queries, and database administration fundamentals.",
        announcements: [
            {
                title: "SQL Review Guide",
                message:
                    "A short review guide covering SQL queries and database normalization has been posted for the class.",
                date: "December 9, 2026",
                type: "info",
            },
        ],
        assessments: [
            {
                title: "SQL Queries Quiz",
                type: "Quiz",
                schedule: "December 17, 2026 · 8:30 AM",
                duration: "40 minutes",
                points: "40 points",
                status: "Available",
            },
            {
                title: "Database Design Test",
                type: "Test",
                schedule: "December 5, 2026 · 9:00 AM",
                duration: "60 minutes",
                points: "50 points",
                status: "Completed",
                score: 44,
                maxScore: 50,
            },
            {
                title: "Normalization Quiz",
                type: "Quiz",
                schedule: "November 28, 2026 · 10:00 AM",
                duration: "25 minutes",
                points: "20 points",
                status: "Completed",
                score: 18,
                maxScore: 20,
            },
        ],
    },
    {
        id: "human-computer-interaction",
        name: "Human Computer Interaction",
        code: "IT 206",
        program: "BSIT 3D",
        instructor: "Prof. Mendoza",
        academicYear: "AY 2026–2027",
        status: "active",
        assessmentCount: 2,
        studentCount: 27,
        addedOrder: 3,
        description:
            "Understand user-centered design, interaction principles, usability evaluation, and interface prototyping.",
        announcements: [
            {
                title: "Prototype Submission Notes",
                message:
                    "Remember to review the usability checklist before submitting your next interface prototype.",
                date: "December 7, 2026",
                type: "info",
            },
        ],
        assessments: [
            {
                title: "Usability Principles Quiz",
                type: "Quiz",
                schedule: "December 18, 2026 · 2:00 PM",
                duration: "30 minutes",
                points: "25 points",
                status: "Available",
            },
            {
                title: "Interface Design Test",
                type: "Test",
                schedule: "December 2, 2026 · 2:00 PM",
                duration: "45 minutes",
                points: "40 points",
                status: "Completed",
                score: 35,
                maxScore: 40,
            },
        ],
    },
    {
        id: "computer-networks",
        name: "Computer Networks",
        code: "IT 201",
        program: "BSIT 2D",
        instructor: "Prof. Garcia",
        academicYear: "AY 2025–2026",
        status: "archived",
        assessmentCount: 5,
        studentCount: 31,
        addedOrder: 2,
        description:
            "Archived class from the previous academic year. Class materials and released assessment records are retained for reference.",
        announcements: [
            {
                title: "Class Archived",
                message:
                    "This class has been archived. You can still review previously posted class information.",
                date: "May 20, 2026",
                type: "info",
            },
        ],
        assessments: [
            {
                title: "Final Examination",
                type: "Examination",
                schedule: "May 12, 2026 · 9:00 AM",
                duration: "120 minutes",
                points: "100 points",
                status: "Completed",
                score: 86,
                maxScore: 100,
            },
            {
                title: "Subnetting Quiz",
                type: "Quiz",
                schedule: "April 20, 2026 · 1:00 PM",
                duration: "30 minutes",
                points: "25 points",
                status: "Completed",
                score: 22,
                maxScore: 25,
            },
        ],
    },
    {
        id: "platform-technologies",
        name: "Platform Technologies",
        code: "IT 202",
        program: "BSIT 2D",
        instructor: "Prof. Lim",
        academicYear: "AY 2025–2026",
        status: "archived",
        assessmentCount: 4,
        studentCount: 29,
        addedOrder: 1,
        description:
            "Archived class from the previous academic year, retained for reference to class announcements and assessment history.",
        announcements: [
            {
                title: "Class Archived",
                message:
                    "This class has been archived following the end of the academic term.",
                date: "May 18, 2026",
                type: "info",
            },
        ],
        assessments: [
            {
                title: "Platform Technologies Final Test",
                type: "Test",
                schedule: "May 10, 2026 · 10:00 AM",
                duration: "60 minutes",
                points: "60 points",
                status: "Completed",
                score: 52,
                maxScore: 60,
            },
        ],
    },
];

/* 4. STATIC ASSESSMENT DIRECTORY DATA
   Only Available and Completed statuses are used in this draft.
*/

/* Placeholder for examination page URL */
const ASSESSMENT_PAGE_URL = "std_examination.html";

const ASSESSMENT_DATA = [
    {
        id: "a-001",
        title: "Midterm Examination",
        type: "Examination",
        classId: "information-security",
        className: "Information Security and Assurance I",
        section: "BSIT 3D",
        schedule: "December 15, 2026 · 9:00 AM",
        sortDate: "2026-12-15T09:00:00",
        duration: "90 min",
        points: "60 pts",
        status: "Available",
    },
    {
        id: "a-002",
        title: "Practical Assessment 2",
        type: "Practical",
        classId: "integrative-programming",
        className: "Integrative Programming and Technologies",
        section: "BSIT 3D",
        schedule: "December 16, 2026 · 1:00 PM",
        sortDate: "2026-12-16T13:00:00",
        duration: "60 min",
        points: "50 pts",
        status: "Available",
    },
    {
        id: "a-003",
        title: "SQL Queries Quiz",
        type: "Quiz",
        classId: "database-management",
        className: "Database Management",
        section: "BSIT 3D",
        schedule: "December 17, 2026 · 8:30 AM",
        sortDate: "2026-12-17T08:30:00",
        duration: "40 min",
        points: "40 pts",
        status: "Available",
    },
    {
        id: "a-004",
        title: "Usability Principles Quiz",
        type: "Quiz",
        classId: "human-computer-interaction",
        className: "Human Computer Interaction",
        section: "BSIT 3D",
        schedule: "December 18, 2026 · 2:00 PM",
        sortDate: "2026-12-18T14:00:00",
        duration: "30 min",
        points: "25 pts",
        status: "Available",
    },
    {
        id: "a-005",
        title: "Database Design Test",
        type: "Test",
        classId: "database-management",
        className: "Database Management",
        section: "BSIT 3D",
        schedule: "December 5, 2026 · 9:00 AM",
        sortDate: "2026-12-05T09:00:00",
        duration: "60 min",
        points: "50 pts",
        status: "Completed",
    },
    {
        id: "a-006",
        title: "Security Fundamentals Quiz",
        type: "Quiz",
        classId: "information-security",
        className: "Information Security and Assurance I",
        section: "BSIT 3D",
        schedule: "December 3, 2026 · 10:00 AM",
        sortDate: "2026-12-03T10:00:00",
        duration: "30 min",
        points: "20 pts",
        status: "Completed",
    },
];

/* 5. SMALL SHARED HELPERS */
function escapeHTML(value) {
    return String(value ?? "").replace(
        /[&<>"']/g,
        (character) =>
            ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            })[character],
    );
}

function readStoredJSON(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

function getProfile() {
    return { ...DEFAULT_PROFILE, ...readStoredJSON("examiguard-profile", {}) };
}

function getInitials(profile) {
    return `${profile.firstName?.[0] || "S"}${profile.lastName?.[0] || "T"}`.toUpperCase();
}

function refreshLucideIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
        window.lucide.createIcons({ attrs: { "stroke-width": 1.8 } });
    }
}

/* 6. DYNAMIC BRAND AND STUDENT PROFILE */
function applyBrand() {
    document.querySelectorAll("[data-brand-name]").forEach((element) => {
        element.textContent = BRAND_CONFIG.name;
    });
    document.querySelectorAll("[data-brand-tagline]").forEach((element) => {
        element.textContent = BRAND_CONFIG.tagline;
    });
    document.querySelectorAll("[data-brand-icon]").forEach((element) => {
        element.setAttribute("data-lucide", BRAND_CONFIG.icon);
    });
    document.querySelectorAll("[data-brand-logo]").forEach((image) => {
        if (BRAND_CONFIG.logoUrl) {
            image.src = BRAND_CONFIG.logoUrl;
            image.alt = `${BRAND_CONFIG.name} logo`;
            image.hidden = false;
        } else {
            image.hidden = true;
        }
    });
    document.querySelectorAll("[data-brand-icon-wrap]").forEach((element) => {
        element.hidden = Boolean(BRAND_CONFIG.logoUrl);
    });
    document.title = `${BRAND_CONFIG.name} | Student Portal`;
}

function applyProfile() {
    const profile = getProfile();
    const fullName = `${profile.firstName} ${profile.lastName}`.trim();
    document
        .querySelectorAll("[data-profile-name]")
        .forEach((element) => (element.textContent = fullName));
    document
        .querySelectorAll("[data-profile-program]")
        .forEach((element) => (element.textContent = profile.program));
    document
        .querySelectorAll("[data-profile-section]")
        .forEach((element) => (element.textContent = profile.section));
    document
        .querySelectorAll("[data-profile-initials]")
        .forEach((element) => (element.textContent = getInitials(profile)));
    document
        .querySelectorAll("[data-welcome-name]")
        .forEach((element) => (element.textContent = profile.firstName));

    const firstName = document.querySelector("[name='firstName']");
    const lastName = document.querySelector("[name='lastName']");
    const studentId = document.querySelector("[name='studentId']");
    if (firstName) firstName.value = profile.firstName;
    if (lastName) lastName.value = profile.lastName;
    if (studentId) studentId.value = profile.studentId;
}

/* 7. LIGHT / DARK MODE */
function initTheme() {
    const savedTheme = localStorage.getItem("examiguard-theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
    setTheme(savedTheme || systemTheme, false);
}

function setTheme(theme, save = true) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    if (save) localStorage.setItem("examiguard-theme", theme);

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
        button.setAttribute(
            "aria-label",
            `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
        );
        button.setAttribute(
            "title",
            `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
        );
        button.innerHTML = `<i data-lucide="${theme === "dark" ? "sun" : "moon"}"></i>`;
    });
    refreshLucideIcons();
}

/* Notification read state is shared across the three static student pages. */
function applyNotificationReadState() {
    const allRead =
        localStorage.getItem("examiguard-notifications-read") === "true";

    document
        .querySelectorAll(".notification-indicator")
        .forEach((indicator) => {
            indicator.hidden = allRead;
        });
    document
        .querySelectorAll("#notifications-modal .notification-item")
        .forEach((item) => {
            item.classList.toggle("is-read", allRead);
        });
    document.querySelectorAll("[data-mark-all-read]").forEach((button) => {
        button.disabled = allRead;
        button.setAttribute(
            "aria-label",
            allRead
                ? "All notifications have been marked as read"
                : "Mark all notifications as read",
        );
    });
}

/* 8. MODALS, PROFILE MENU, AND GLOBAL CONTROLS */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal && typeof modal.showModal === "function") modal.showModal();
}

function initGlobalInteractions() {
    document.addEventListener("click", (event) => {
        const signOutButton = event.target.closest("[data-signout]");
        if (signOutButton) {
            document
                .querySelector("[data-profile-menu]")
                ?.classList.remove("is-open");

            document
                .querySelector("[data-profile-menu-toggle]")
                ?.setAttribute("aria-expanded", "false");

            openModal("signout-modal");
            return;
        }

        const confirmSignOut = event.target.closest("[data-confirm-signout]");
        if (confirmSignOut) {
            localStorage.clear();
            sessionStorage.clear();
            window.location.href = "../../src/login/login.html";
            return;
        }

        const openButton = event.target.closest("[data-open-modal]");
        if (openButton) openModal(openButton.dataset.openModal);

        const closeButton = event.target.closest("[data-close-modal]");
        if (closeButton) closeButton.closest("dialog")?.close();

        const markAllReadButton = event.target.closest("[data-mark-all-read]");
        if (markAllReadButton && !markAllReadButton.disabled) {
            localStorage.setItem("examiguard-notifications-read", "true");
            applyNotificationReadState();
        }

        const themeButton = event.target.closest("[data-theme-toggle]");
        if (themeButton) {
            const current = document.documentElement.dataset.theme || "light";
            setTheme(current === "dark" ? "light" : "dark");
        }

        const profileButton = event.target.closest(
            "[data-profile-menu-toggle]",
        );
        if (profileButton) {
            const menu = document.querySelector("[data-profile-menu]");
            const isOpen = menu?.classList.toggle("is-open");
            profileButton.setAttribute(
                "aria-expanded",
                String(Boolean(isOpen)),
            );
        } else if (
            !event.target.closest("[data-profile-menu]") &&
            !event.target.closest("[data-profile-menu-toggle]")
        ) {
            document
                .querySelector("[data-profile-menu]")
                ?.classList.remove("is-open");
            document
                .querySelector("[data-profile-menu-toggle]")
                ?.setAttribute("aria-expanded", "false");
        }
    });

    document.querySelectorAll("dialog.app-modal").forEach((dialog) => {
        dialog.addEventListener("click", (event) => {
            if (event.target === dialog) dialog.close();
        });
    });

    document.querySelectorAll("[data-join-code]").forEach((input) => {
        input.addEventListener("input", () => {
            const preview = document.querySelector("[data-join-preview]");
            if (preview) preview.hidden = input.value.trim().length < 4;
        });
    });

    const joinForm = document.querySelector("[data-join-form]");
    if (joinForm) {
        joinForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const code = joinForm
                .querySelector("[data-join-code]")
                ?.value.trim();
            if (!code) return;
            const confirmation = document.querySelector(
                "[data-join-confirmation]",
            );
            if (confirmation) {
                confirmation.hidden = false;
                confirmation.textContent =
                    "Demo only: class-code validation is not connected to a server yet.";
            }
        });
    }

    const profileForm = document.querySelector("[data-profile-form]");
    if (profileForm) {
        profileForm.addEventListener("submit", (event) => {
            event.preventDefault();
            const profile = getProfile();
            profile.firstName =
                profileForm.elements.firstName.value.trim() ||
                profile.firstName;
            profile.lastName =
                profileForm.elements.lastName.value.trim() || profile.lastName;
            profile.studentId =
                profileForm.elements.studentId.value.trim() ||
                profile.studentId;
            localStorage.setItem("examiguard-profile", JSON.stringify(profile));
            applyProfile();
            profileForm.closest("dialog")?.close();
        });
    }
}

/* 9. DASHBOARD STATIC COUNTS */
function initDashboard() {
    const classCount = document.querySelector("[data-dashboard-class-count]");
    const assessmentCount = document.querySelector(
        "[data-dashboard-assessment-count]",
    );
    if (classCount)
        classCount.textContent = CLASS_DATA.filter(
            (item) => item.status === "active",
        ).length;
    if (assessmentCount)
        assessmentCount.textContent = ASSESSMENT_DATA.filter(
            (item) => item.status === "Available",
        ).length;
}

/* 10. MY CLASSES: SEARCH, SORT, ACTIVE / ARCHIVED, CLASS DETAIL */
let currentClassView = "active";
let currentClassId = null;

function classCardTemplate(item) {
    const archived = item.status === "archived";
    return `
        <article class="class-card" data-class-card data-open-class-card="${escapeHTML(item.id)}">
            <div class="class-card__topline">
                <span class="status-pill ${archived ? "status-pill--neutral" : "status-pill--available"}">
                    <span class="status-pill__dot"></span>${archived ? "Archived" : "Active"}
                </span>
                <span class="class-card__course">${escapeHTML(item.code)}</span>
            </div>
            <div class="class-card__body">
                <div class="class-card__icon"><i data-lucide="book-open-check"></i></div>
                <div class="class-card__details">
                    <h3>${escapeHTML(item.name)}</h3>
                    <p class="class-card__meta">${escapeHTML(item.program)} <span>•</span> ${escapeHTML(item.academicYear)}</p>
                    <p class="class-card__teacher"><i data-lucide="user-round"></i>${escapeHTML(item.instructor)}</p>
                </div>
            </div>
            <div class="class-card__footer">
                <span><i data-lucide="clipboard-list"></i>${item.assessmentCount} assessments</span>
                <span><i data-lucide="users"></i>${item.studentCount} students</span>
                <button class="text-action" type="button" data-open-class="${escapeHTML(item.id)}">View Class <i data-lucide="arrow-up-right"></i></button>
            </div>
        </article>`;
}

function renderClassCards() {
    const grid = document.querySelector("[data-class-grid]");
    if (!grid) return;

    const search = (document.querySelector("[data-class-search]")?.value || "")
        .trim()
        .toLowerCase();
    const sort = document.querySelector("[data-class-sort]")?.value || "recent";
    let classes = CLASS_DATA.filter((item) => item.status === currentClassView);

    classes = classes.filter((item) =>
        [
            item.name,
            item.code,
            item.instructor,
            item.program,
            item.academicYear,
        ].some((value) => value.toLowerCase().includes(search)),
    );

    if (sort === "name-asc")
        classes.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === "name-desc")
        classes.sort((a, b) => b.name.localeCompare(a.name));
    else if (sort === "instructor")
        classes.sort((a, b) => a.instructor.localeCompare(b.instructor));
    else classes.sort((a, b) => b.addedOrder - a.addedOrder);

    grid.innerHTML = classes.length
        ? classes.map(classCardTemplate).join("")
        : `<div class="empty-state"><div class="empty-state__icon"><i data-lucide="search-x"></i></div><h3>No classes found</h3><p>Try another search term or switch the class view.</p></div>`;

    refreshLucideIcons();
    document.querySelectorAll("[data-class-tab]").forEach((button) => {
        const active = button.dataset.classTab === currentClassView;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    const activeCount = CLASS_DATA.filter(
        (item) => item.status === "active",
    ).length;
    const archivedCount = CLASS_DATA.filter(
        (item) => item.status === "archived",
    ).length;
    const activeLabel = document.querySelector("[data-active-class-count]");
    const archivedLabel = document.querySelector("[data-archived-class-count]");
    if (activeLabel) activeLabel.textContent = activeCount;
    if (archivedLabel) archivedLabel.textContent = archivedCount;
}

function showClassList() {
    document
        .querySelector("[data-class-list-view]")
        ?.classList.remove("is-hidden");
    document
        .querySelector("[data-class-detail-view]")
        ?.classList.add("is-hidden");
    currentClassId = null;

    // Clear a dashboard shortcut's class query when returning to the directory.
    const currentUrl = new URL(window.location.href);
    if (currentUrl.searchParams.has("class")) {
        currentUrl.searchParams.delete("class");
        window.history.replaceState({}, "", currentUrl);
    }
}

function getScholasticSummary(item) {
    const completed = item.assessments.filter(
        (assessment) =>
            assessment.status === "Completed" &&
            Number.isFinite(assessment.score) &&
            Number.isFinite(assessment.maxScore),
    );
    const earned = completed.reduce(
        (total, assessment) => total + assessment.score,
        0,
    );
    const possible = completed.reduce(
        (total, assessment) => total + assessment.maxScore,
        0,
    );
    const percentage = possible > 0 ? (earned / possible) * 100 : 0;

    return {
        completed,
        earned,
        possible,
        percentage,
        completedCount: completed.length,
    };
}


function renderScholasticReport(item) {
    const summary = getScholasticSummary(item);
<<<<<<< HEAD
    const percentageLabel =
        summary.possible > 0 ? `${summary.percentage.toFixed(1)}%` : "—";
=======

    const percentageLabel = summary.possible > 0
        ? `${summary.percentage.toFixed(1)}%`
        : "—";

>>>>>>> d4ee8b47b4b590c50ebc8ca7b96a3d065e0fca76
    const resultRows = summary.completed.length
        ? summary.completed
              .map(
                  (assessment) => `
            <div class="scholastic-result-row">
                <div class="scholastic-result-row__details">
                    <strong>${escapeHTML(assessment.title)}</strong>
                    <small>${escapeHTML(assessment.type)} · ${escapeHTML(assessment.schedule)}</small>
                </div>
<<<<<<< HEAD
                <strong class="scholastic-result-row__score">${assessment.score} / ${assessment.maxScore}</strong>
            </div>`,
              )
              .join("")
        : `<p class="scholastic-report__empty">No released assessment results are available for this subject yet.</p>`;
=======

                <strong class="scholastic-result-row__score">
                    ${assessment.score} / ${assessment.maxScore}
                </strong>
            </div>
        `).join("")
        : `<p class="scholastic-report__empty">
            No released assessment results are available for this subject yet.
        </p>`;
>>>>>>> d4ee8b47b4b590c50ebc8ca7b96a3d065e0fca76

    return `
        <div class="scholastic-report">

            <!-- Summary Metrics -->
            <div class="scholastic-report__metrics">

                <div class="scholastic-metric">
                    <span>Assessments Completed</span>
                    <strong>${summary.completedCount}</strong>
                </div>

                <div class="scholastic-metric">
                    <span>Overall Result</span>
                    <strong>${percentageLabel}</strong>
                </div>

            </div>

            <!-- Individual Assessment Results -->
            <div class="scholastic-report__results">
                <h3>Assessment Results</h3>
                ${resultRows}
            </div>

            <!-- Report Actions -->
            <div class="scholastic-report__actions">
                <button
                    class="button button--secondary button--small"
                    type="button"
                    disabled
                    aria-disabled="true">
                    <i data-lucide="download"></i>
                    Download Summary
                </button>

                <button
                    class="button button--secondary button--small"
                    type="button"
                    disabled
                    aria-disabled="true">
                    <i data-lucide="printer"></i>
                    Print Summary
                </button>
            </div>

            <p class="scholastic-report__note">
                Download and print are visual placeholders in this prototype.
            </p>

        </div>
    `;
}


function showClassDetail(classId) {
    const item = CLASS_DATA.find((entry) => entry.id === classId);
    if (!item) return;
    currentClassId = classId;

    const listView = document.querySelector("[data-class-list-view]");
    const detailView = document.querySelector("[data-class-detail-view]");
    if (!listView || !detailView) return;

    listView.classList.add("is-hidden");
    detailView.classList.remove("is-hidden");

    detailView.querySelector("[data-detail-title]").textContent = item.name;
    detailView.querySelector("[data-detail-code]").textContent =
        `${item.program} · ${item.code}`;
    detailView
        .querySelectorAll("[data-detail-instructor]")
        .forEach((element) => (element.textContent = item.instructor));
    detailView
        .querySelectorAll("[data-detail-year]")
        .forEach((element) => (element.textContent = item.academicYear));
    detailView.querySelector("[data-detail-description]").textContent =
        item.description;
    detailView.querySelector("[data-detail-report]").innerHTML =
        renderScholasticReport(item);

    const announcementList = detailView.querySelector(
        "[data-detail-announcements]",
    );
    announcementList.innerHTML = item.announcements
        .map(
            (announcement) => `
        <article class="announcement-item">
            <div class="announcement-item__icon"><i data-lucide="${announcement.type === "important" ? "megaphone" : "info"}"></i></div>
            <div class="announcement-item__content">
                <div class="announcement-item__heading"><h4>${escapeHTML(announcement.title)}</h4><time>${escapeHTML(announcement.date)}</time></div>
                <p>${escapeHTML(announcement.message)}</p>
            </div>
        </article>`,
        )
        .join("");

    const assessmentList = detailView.querySelector(
        "[data-detail-assessments]",
    );
    assessmentList.innerHTML = item.assessments
        .map(
            (assessment) => `
        <article class="detail-assessment">
            <div class="detail-assessment__icon"><i data-lucide="clipboard-check"></i></div>
            <div class="detail-assessment__content">
                <div class="detail-assessment__title-row"><h4>${escapeHTML(assessment.title)}</h4><span class="status-pill ${assessment.status === "Available" ? "status-pill--available" : "status-pill--completed"}"><span class="status-pill__dot"></span>${escapeHTML(assessment.status)}</span></div>
                <p>${escapeHTML(assessment.type)} <span>•</span> ${escapeHTML(assessment.schedule)}</p>
                <small>${escapeHTML(assessment.duration)} <span>•</span> ${escapeHTML(assessment.points)}</small>
            </div>
<<<<<<< HEAD
            ${assessment.status === "Available" ? `<button class="button button--primary button--small" type="button">Take Assessment</button>` : `<span class="detail-assessment__completed"><i data-lucide="check-circle-2"></i> Submitted</span>`}
        </article>`,
        )
        .join("");
=======
            ${assessment.status === "Available"
                ? `<a class="button button--primary button--small" href="std_examination.html">Take Assessment</a>`
                : `<span class="detail-assessment__completed"><i data-lucide="check-circle-2"></i> Submitted</span>`}
        </article>`).join("");
>>>>>>> d4ee8b47b4b590c50ebc8ca7b96a3d065e0fca76

    refreshLucideIcons();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function initClasses() {
    if (!document.querySelector("[data-class-grid]")) return;

    document.querySelectorAll("[data-class-tab]").forEach((button) => {
        button.addEventListener("click", () => {
            currentClassView = button.dataset.classTab;
            showClassList();
            renderClassCards();
        });
    });

    document
        .querySelector("[data-class-search]")
        ?.addEventListener("input", renderClassCards);
    document
        .querySelector("[data-class-sort]")
        ?.addEventListener("change", renderClassCards);
    document
        .querySelector("[data-class-grid]")
        .addEventListener("click", (event) => {
            const button = event.target.closest("[data-open-class]");
            const card = event.target.closest("[data-open-class-card]");
            const classId =
                button?.dataset.openClass || card?.dataset.openClassCard;
            if (classId) showClassDetail(classId);
        });
    document
        .querySelector("[data-back-to-classes]")
        ?.addEventListener("click", () => {
            showClassList();
            renderClassCards();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });

    renderClassCards();

    const requestedClassId = new URLSearchParams(window.location.search).get(
        "class",
    );
    if (
        requestedClassId &&
        CLASS_DATA.some((item) => item.id === requestedClassId)
    ) {
        showClassDetail(requestedClassId);
    }
}

/* 11. ASSESSMENTS: SEARCH, CLASS FILTER, STATUS FILTER, SORT */
let currentAssessmentStatus = "All";

function assessmentRowTemplate(item) {
    const isAvailable = item.status === "Available";
    return `
        <tr class="assessment-row" data-assessment-row>
            <td><div class="assessment-name"><span class="assessment-type-icon"><i data-lucide="${item.type === "Examination" ? "file-check-2" : item.type === "Practical" ? "laptop" : item.type === "Test" ? "file-text" : "clipboard-list"}"></i></span><div><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.type)}</small></div></div></td>
            <td><span class="table-class-name">${escapeHTML(item.className)}</span><small class="table-subtext">${escapeHTML(item.section)}</small></td>
            <td><span class="table-schedule"><i data-lucide="calendar-days"></i>${escapeHTML(item.schedule)}</span></td>
            <td><span class="table-metrics"><i data-lucide="clock-3"></i>${escapeHTML(item.duration)}</span><span class="table-metrics"><i data-lucide="award"></i>${escapeHTML(item.points)}</span></td>
            <td><span class="status-pill ${isAvailable ? "status-pill--available" : "status-pill--completed"}"><span class="status-pill__dot"></span>${escapeHTML(item.status)}</span></td>
            <td>${isAvailable ? `<button class="button button--primary button--small" type="button" data-assessment-details="${escapeHTML(item.id)}">View Details</button>` : `<button class="button button--secondary button--small" type="button" data-assessment-result="${escapeHTML(item.id)}">View Result</button>`}</td>
        </tr>`;
}

function renderAssessments() {
    const body = document.querySelector("[data-assessment-table-body]");
    if (!body) return;

    const search = (
        document.querySelector("[data-assessment-search]")?.value || ""
    )
        .trim()
        .toLowerCase();
    const classId =
        document.querySelector("[data-assessment-class-filter]")?.value ||
        "all";
    const sort =
        document.querySelector("[data-assessment-sort]")?.value || "date-asc";

    let items = ASSESSMENT_DATA.filter((item) => {
        const matchesStatus =
            currentAssessmentStatus === "All" ||
            item.status === currentAssessmentStatus;
        const matchesClass = classId === "all" || item.classId === classId;
        const matchesSearch = [
            item.title,
            item.type,
            item.className,
            item.section,
            item.status,
        ].some((value) => value.toLowerCase().includes(search));
        return matchesStatus && matchesClass && matchesSearch;
    });

    if (sort === "date-desc")
        items.sort((a, b) => new Date(b.sortDate) - new Date(a.sortDate));
    else if (sort === "name-asc")
        items.sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === "name-desc")
        items.sort((a, b) => b.title.localeCompare(a.title));
    else if (sort === "class-asc")
        items.sort((a, b) => a.className.localeCompare(b.className));
    else items.sort((a, b) => new Date(a.sortDate) - new Date(b.sortDate));

    body.innerHTML = items.length
        ? items.map(assessmentRowTemplate).join("")
        : `<tr><td colspan="6"><div class="empty-state empty-state--table"><div class="empty-state__icon"><i data-lucide="search-x"></i></div><h3>No assessments found</h3><p>Adjust your search or filters and try again.</p></div></td></tr>`;

    document.querySelectorAll("[data-assessment-status]").forEach((button) => {
        const active =
            button.dataset.assessmentStatus === currentAssessmentStatus;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
        const count = button.querySelector("[data-status-count]");
        if (count) {
            const value =
                button.dataset.assessmentStatus === "All"
                    ? ASSESSMENT_DATA.length
                    : ASSESSMENT_DATA.filter(
                          (item) =>
                              item.status === button.dataset.assessmentStatus,
                      ).length;
            count.textContent = value;
        }
    });

    refreshLucideIcons();
}

function initAssessments() {
    const table = document.querySelector("[data-assessment-table-body]");
    if (!table) return;

    document
        .querySelector("[data-assessment-search]")
        ?.addEventListener("input", renderAssessments);
    document
        .querySelector("[data-assessment-class-filter]")
        ?.addEventListener("change", renderAssessments);
    document
        .querySelector("[data-assessment-sort]")
        ?.addEventListener("change", renderAssessments);

    document.querySelectorAll("[data-assessment-status]").forEach((button) => {
        button.addEventListener("click", () => {
            currentAssessmentStatus = button.dataset.assessmentStatus;
            renderAssessments();
        });
    });

    table.addEventListener("click", (event) => {
        const detailsButton = event.target.closest("[data-assessment-details]");
        const resultButton = event.target.closest("[data-assessment-result]");
        if (detailsButton) {
            const item = ASSESSMENT_DATA.find(
                (entry) => entry.id === detailsButton.dataset.assessmentDetails,
            );
            if (item) fillAssessmentModal(item, "details");
        }
        if (resultButton) {
            const item = ASSESSMENT_DATA.find(
                (entry) => entry.id === resultButton.dataset.assessmentResult,
            );
            if (item) fillAssessmentModal(item, "result");
        }
    });

    renderAssessments();
}

function fillAssessmentModal(item, mode) {
    const dialog = document.getElementById("assessment-info-modal");
    if (!dialog) return;
<<<<<<< HEAD
    dialog.querySelector("[data-assessment-modal-title]").textContent =
        item.title;
    dialog.querySelector("[data-assessment-modal-class]").textContent =
        item.className;
    dialog.querySelector("[data-assessment-modal-type]").textContent =
        item.type;
    dialog.querySelector("[data-assessment-modal-schedule]").textContent =
        item.schedule;
    dialog.querySelector("[data-assessment-modal-duration]").textContent =
        item.duration;
    dialog.querySelector("[data-assessment-modal-points]").textContent =
        item.points;
    dialog.querySelector("[data-assessment-modal-status]").textContent =
        item.status;
    dialog.querySelector("[data-assessment-modal-note]").textContent =
        mode === "result"
            ? "This is a frontend sample. Result details and scores are not connected to a backend yet."
            : "Review the instructor's instructions and ensure you are ready before starting this assessment.";
=======
    dialog.querySelector("[data-assessment-modal-title]").textContent = item.title;
    dialog.querySelector("[data-assessment-modal-class]").textContent = item.className;
    dialog.querySelector("[data-assessment-modal-type]").textContent = item.type;
    dialog.querySelector("[data-assessment-modal-schedule]").textContent = item.schedule;
    dialog.querySelector("[data-assessment-modal-duration]").textContent = item.duration;
    dialog.querySelector("[data-assessment-modal-points]").textContent = item.points;
    dialog.querySelector("[data-assessment-modal-status]").textContent = item.status;
    dialog.querySelector("[data-assessment-modal-note]").textContent = mode === "result"
        ? "This is a frontend sample. Result details and scores are not connected to a backend yet."
        : "Review the instructor's instructions and ensure you are ready before starting this assessment.";
    
    // Examination Page Link
    const modalFooter = dialog.querySelector("[data-assessment-modal-footer]");
    if (modalFooter) {
        const canTakeAssessment = mode === "details" && item.status === "Available";
        modalFooter.innerHTML = canTakeAssessment
            ? `<a class="button button--primary" href="${ASSESSMENT_PAGE_URL}">Take Assessment</a>`
            : `<button class="button button--secondary" type="button" data-close-modal>Close</button>`;
    }

>>>>>>> d4ee8b47b4b590c50ebc8ca7b96a3d065e0fca76
    openModal("assessment-info-modal");
}

/* 12. INITIALIZE THE CURRENT PAGE */
document.addEventListener("DOMContentLoaded", () => {
    applyBrand();
    initTheme();
    applyProfile();
    applyNotificationReadState();
    initGlobalInteractions();
    initDashboard();
    initClasses();
    initAssessments();
    refreshLucideIcons();
});
