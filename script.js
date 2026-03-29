const cols = [
  { id: "backlog", name: "Backlog", dot: "#5a5a78", color: null },
  { id: "todo", name: "To Do", dot: "#4facfe", color: "rgba(79,172,254,0.08)" },
  {
    id: "inprogress",
    name: "In Progress",
    dot: "#f5a623",
    color: "rgba(245,166,35,0.08)",
  },
  {
    id: "review",
    name: "Review",
    dot: "#9333ea",
    color: "rgba(147,51,234,0.08)",
  },
  { id: "done", name: "Done", dot: "#00c97d", color: "rgba(0,201,125,0.08)" },
];

const priorities = { high: "#ff4d6a", med: "#f5a623", low: "#00c97d" };
const tagStyles = {
  Design: { bg: "rgba(147,51,234,0.15)", color: "#c084fc" },
  Dev: { bg: "rgba(79,172,254,0.15)", color: "#7dd3fc" },
  Bug: { bg: "rgba(255,77,106,0.15)", color: "#ff4d6a" },
  Research: { bg: "rgba(245,166,35,0.15)", color: "#fbbf24" },
  Marketing: { bg: "rgba(0,201,125,0.15)", color: "#34d399" },
  UX: { bg: "rgba(244,63,94,0.15)", color: "#fb7185" },
  Infra: { bg: "rgba(156,163,175,0.15)", color: "#9ca3af" },
};

const avatarColors = [
  "#7c5cfc",
  "#f5a623",
  "#4facfe",
  "#ff4d6a",
  "#00c97d",
  "#9333ea",
];

const teamMembers = [
  { init: "AL", color: "#7c5cfc" },
  { init: "BR", color: "#f5a623" },
  { init: "CF", color: "#4facfe" },
  { init: "DM", color: "#ff4d6a" },
  { init: "ES", color: "#00c97d" },
];

let tasks = [
  {
    id: 1,
    col: "inprogress",
    title: "Redesign onboarding flow",
    desc: "Improve the new user experience with cleaner steps and better visual hierarchy.",
    priority: "high",
    tags: ["Design", "UX"],
    due: "2025-03-28",
    assignees: [0, 2],
    checklist: [1, 1, 1, 0, 0],
    attachments: 2,
  },
  {
    id: 2,
    col: "inprogress",
    title: "API rate limiting middleware",
    desc: "Implement per-user rate limiting for all public API endpoints.",
    priority: "high",
    tags: ["Dev", "Infra"],
    due: "2025-03-29",
    assignees: [1],
    checklist: [1, 1, 0, 0],
    attachments: 0,
  },
  {
    id: 3,
    col: "todo",
    title: "Write unit tests for auth module",
    desc: "Cover all edge cases in the authentication flow with Jest.",
    priority: "med",
    tags: ["Dev"],
    due: "2025-04-02",
    assignees: [1, 3],
    checklist: [1, 0, 0],
    attachments: 0,
  },
  {
    id: 4,
    col: "review",
    title: "Landing page A/B test copy",
    desc: "Test 3 headline variants to optimize conversion rate.",
    priority: "med",
    tags: ["Marketing"],
    due: "2025-03-30",
    assignees: [4],
    checklist: [1, 1, 1, 1],
    attachments: 3,
  },
  {
    id: 5,
    col: "done",
    title: "Set up CI/CD pipeline",
    desc: "GitHub Actions workflow for automatic testing and deployment.",
    priority: "high",
    tags: ["Dev", "Infra"],
    due: "2025-03-25",
    assignees: [1, 2],
    checklist: [1, 1, 1, 1, 1],
    attachments: 1,
  },
  {
    id: 6,
    col: "backlog",
    title: "Localization support (PT/ES)",
    desc: "Add i18n support for Portuguese and Spanish markets.",
    priority: "low",
    tags: ["Dev"],
    due: "2025-04-15",
    assignees: [3],
    checklist: [],
    attachments: 0,
  },
  {
    id: 7,
    col: "todo",
    title: "User research interviews",
    desc: "Conduct 8 user interviews to gather feedback on the new dashboard.",
    priority: "med",
    tags: ["Research", "UX"],
    due: "2025-04-03",
    assignees: [0, 4],
    checklist: [1, 1, 0, 0, 0],
    attachments: 2,
  },
  {
    id: 8,
    col: "backlog",
    title: "Mobile app deep links",
    desc: "Implement universal links and app store redirect logic.",
    priority: "med",
    tags: ["Dev"],
    due: "2025-04-20",
    assignees: [1],
    checklist: [],
    attachments: 0,
  },
  {
    id: 9,
    col: "inprogress",
    title: "Fix payment gateway bug",
    desc: "Users getting error on checkout step 3 with certain card types.",
    priority: "high",
    tags: ["Bug"],
    due: "2025-03-27",
    assignees: [2, 3],
    checklist: [1, 1, 1, 0],
    attachments: 1,
  },
  {
    id: 10,
    col: "review",
    title: "Brand style guide v3",
    desc: "Updated typography, colors, and component documentation.",
    priority: "low",
    tags: ["Design"],
    due: "2025-04-01",
    assignees: [0],
    checklist: [1, 1, 1, 1, 0],
    attachments: 5,
  },
  {
    id: 11,
    col: "done",
    title: "Database migration scripts",
    desc: "Migrated 4 legacy tables to new normalized schema.",
    priority: "high",
    tags: ["Dev", "Infra"],
    due: "2025-03-24",
    assignees: [1, 2, 3],
    checklist: [1, 1, 1, 1],
    attachments: 0,
  },
  {
    id: 12,
    col: "todo",
    title: "Email digest feature",
    desc: "Weekly summary email with top activity and upcoming deadlines.",
    priority: "low",
    tags: ["Dev", "Marketing"],
    due: "2025-04-10",
    assignees: [3, 4],
    checklist: [0, 0, 0],
    attachments: 0,
  },
];

let nextId = 13,
  activeFilter = "all",
  searchQ = "",
  dragging = null;

function getFilteredTasks(colId) {
  const today = new Date().toISOString().slice(0, 10);
  const soon = new Date(Date.now() + 3 * 24 * 3600 * 1000)
    .toISOString()
    .slice(0, 10);

  return tasks.filter((t) => {
    if (t.col !== colId) return false;
    const q = searchQ.toLowerCase();

    if (
      q &&
      !t.title.toLowerCase().includes(q) &&
      !t.desc.toLowerCase().includes(q)
    )
      return false;

    if (activeFilter === "overdue" && t.due >= today) return false;
    if (activeFilter === "soon" && (t.due < today || t.due > soon))
      return false;

    if (activeFilter === "high" && t.priority !== "high") return false;

    return true;
  });
}

function render() {
  const board = document.getElementById("board");
  board.innerHTML = "";
  const today = new Date().toISOString().slice(0, 10);
  const soon = new Date(Date.now() + 3 * 24 * 3600 * 1000)
    .toISOString()
    .slice(0, 10);

  cols.forEach((col) => {
    const colTasks = getFilteredTasks(col.id);
    const colEl = document.createElement("div");
    colEl.className = "column";

    const body = document.createElement("div");
    body.className = "col-body";
    body.dataset.col = col.id;
    colEl.innerHTML = `
        <div class="col-header">
            <div class="col-dot" style="background:${col.dot}"></div>
            <div class="col-name">${col.name}</div>
            <div class="col-count">${colTasks.length}</div>
            <button class="col-add" onclick="quickAdd('${col.id}')">+</button>
        </div>
    `;

    if (col.color) colEl.style.background = col.color;
    colTasks.forEach((t) => {
      const clDone = t.checklist.filter(Boolean).length,
        clTotal = t.checklist.length;

      const isOverdue = t.due < today,
        isSoon = !isOverdue && t.due <= soon;

      const card = document.createElement("div");
      card.className = "task";
      card.draggable = true;
      card.dataset.id = t.id;
      card.innerHTML = `
        <div class="task-header">
            <div class="task-priority" style="background:${priorities[t.priority]}"></div>
            <div class="task-title">${t.title}</div>
            <button class="task-menu" onclick="deleteTask(${t.id},event)">&#xB7;&#xB7;&#xB7;</button>
        </div>

        ${t.desc ? `
            <div class="task-desc">${t.desc}</div>
        ` : ""}

        <div class="task-meta">
            <div class="task-avatars">
                ${t.assignees.map((i) => `
                    <div class="avatar" style="background:${teamMembers[i].color}">${teamMembers[i].init}</div>
                `).join("")}
            </div>

            ${t.tags.map((tg) => {
                const ts = tagStyles[tg] || {
                  bg: "rgba(255,255,255,0.08)",
                  color: "#888",
                };

                return `<span class="task-tag" style="background:${ts.bg};color:${ts.color}">${tg}</span>`;
            }).join("",)}

            <div class="task-due ${isOverdue ? "overdue" : isSoon ? "soon" : ""}">
                ${isOverdue ? "!" : isSoon ? "~" : ""} ${t.due}
            </div>
        </div>

        ${clTotal > 0 ? `
            <div class="task-checklist" style="margin-top:8px">
                <div style="font-size:10px;color:var(--muted)">
                    ${clDone}/${clTotal} done
                </div>
                <div class="cl-bar">
                    <div class="cl-fill" style="width:${clTotal ? (clDone / clTotal) * 100 : 0}%"></div>
                </div>
            </div>
        ` : ""}

        ${t.attachments > 0 ? `
            <div class="task-attachments" style="margin-top:6px">
                <svg width="10" height="10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66L9.64 17.17A2 2 0 116.81 14.34l8.51-8.51"/>
                </svg> 
                ${t.attachments} file${t.attachments !== 1 ? "s" : ""}
            </div>
        ` : ""}`;

      card.addEventListener("dragstart", () => {
        dragging = t.id;
        card.classList.add("dragging");
      });

      card.addEventListener("dragend", () => {
        dragging = null;
        card.classList.remove("dragging");
      });

      body.appendChild(card);
    });

    body.addEventListener("dragover", (e) => {
      e.preventDefault();
      body.classList.add("drag-over");
    });

    body.addEventListener("dragleave", () =>
      body.classList.remove("drag-over"),
    );

    body.addEventListener("drop", (e) => {
      e.preventDefault();
      body.classList.remove("drag-over");
      if (dragging != null) {
        const t2 = tasks.find((t) => t.id === +dragging);
        if (t2) {
          t2.col = col.id;
          render();
        }
      }
    });

    const qa = document.createElement("div");
    qa.className = "quick-add";
    qa.innerHTML = `
        <input class="quick-input" placeholder="Quick add task..." id="qa-${col.id}" onkeydown="if(event.key==='Enter')submitQA('${col.id}')">
        <button class="quick-submit" onclick="submitQA('${col.id}')">+</button>
    `;

    colEl.appendChild(body);
    colEl.appendChild(qa);
    board.appendChild(colEl);
  });

  renderStats();
}

function submitQA(colId) {
  const input = document.getElementById("qa-" + colId);
  const val = input.value.trim();
  if (!val) return;
  tasks.push({
    id: nextId++,
    col: colId,
    title: val,
    desc: "",
    priority: "med",
    tags: [],
    due: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().slice(0, 10),
    assignees: [0],
    checklist: [],
    attachments: 0,
  });

  input.value = "";
  render();
}

function quickAdd(col) {
  const input = document.getElementById("qa-" + col);
  if (input) input.focus();
}

function deleteTask(id, e) {
  e.stopPropagation();
  tasks = tasks.filter((t) => t.id !== id);
  render();
}

function setFilter(el, f) {
  activeFilter = f;
  document
    .querySelectorAll(".fbtn")
    .forEach((b) => b.classList.remove("active"));

  el.classList.add("active");
  render();
}

function filterTasks() {
  searchQ = document.getElementById("searchInput").value;
  render();
}

function renderStats() {
  const total = tasks.length,
    done = tasks.filter((t) => t.col === "done").length,
    inprog = tasks.filter((t) => t.col === "inprogress").length,
    today = new Date().toISOString().slice(0, 10),
    overdue = tasks.filter((t) => t.due < today && t.col !== "done").length;

  document.getElementById("statsRow").innerHTML = `
    <div class="stat-pill">
        <div class="stat-icon">📋</div>
        <div class="stat-text">
            <strong>${total}</strong>Total tasks
        </div>
    </div>
    <div class="stat-pill">
        <div class="stat-icon">✅</div>
        <div class="stat-text">
            <strong style="color:var(--green)">${done}</strong>Completed
        </div>
    </div>
    <div class="stat-pill">
        <div class="stat-icon">⚡</div>
        <div class="stat-text">
            <strong style="color:var(--yellow)">${inprog}</strong>In progress
        </div>
    </div>
    <div class="stat-pill">
        <div class="stat-icon">⚠️</div>
        <div class="stat-text">
            <strong style="color:var(--red)">${overdue}</strong>Overdue
        </div>
    </div>
    <div class="stat-pill">
        <div class="stat-icon">📊</div>
        <div class="stat-text">
            <strong style="color:var(--accent)">${Math.round((done / total) * 100)}%</strong>Completion
        </div>
    </div>
  `;
}

document.querySelectorAll(".htab").forEach((t) =>
  t.addEventListener("click", function () {
    document
      .querySelectorAll(".htab")
      .forEach((x) => x.classList.remove("active"));

    this.classList.add("active");
  }),
);

render();
