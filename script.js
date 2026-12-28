const websites = [
    {
    name: "About Me / Shiro",
    url: "https://shiro-go.github.io/Shiro/",
    status: "published"
  },
  {
    name: "Portfolio",
    url: "https://shiro-go.github.io/Portfolio/",
    status: "published"
  },
  {
    name: "Todo List",
    url: "https://shiro-go.github.io/todo-list/",
    status: "published"
  },
  {
    name: "Markdown Visualizer",
    url: "https://shiro-go.github.io/markdown-visualizer/",
    status: "published"
  }
];

const otherProjects = [
  {
    name: "3D Game Wolfenstein Like",
    type: "Python / Pygame",
    url: "https://github.com/Shiro-go/3d-game-wolfenstein-like"
  },
  {
    name: "Sorting Visualizer",
    type: "C / Terminal",
    url: "https://github.com/Shiro-go/Sorting-visualizer"
  }
];

const websiteList = document.getElementById("website-list");
const repoList = document.getElementById("repo-list");

function createStatusClass(status) {
  if (status === "published") return "status-online";
  if (status === "offline") return "status-offline";
  return "status-outdated";
}

function createWebsiteRow(project) {
  const row = document.createElement("div");
  row.className = "project-row";

  const left = document.createElement("div");
  left.className = "project-left";

  const title = document.createElement("div");
  title.className = "project-title";
  title.textContent = project.name;

  const link = document.createElement("a");
  link.className = "project-link";
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = project.url;

  const badge = document.createElement("div");
  badge.className = `status-badge ${createStatusClass(project.status)}`;
  badge.textContent = project.status;

  left.appendChild(title);
  left.appendChild(link);
  row.appendChild(left);
  row.appendChild(badge);

  return row;
}

function createRepoRow(project) {
  const row = document.createElement("div");
  row.className = "repo-row";

  const title = document.createElement("div");
  title.className = "repo-title";
  title.textContent = project.name;

  const type = document.createElement("div");
  type.className = "repo-type";
  type.textContent = project.type;

  const link = document.createElement("a");
  link.className = "repo-anchor";
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "View on GitHub";

  row.appendChild(title);
  row.appendChild(type);
  row.appendChild(link);

  return row;
}

function renderProjects() {
  const query = document.getElementById("projectSearch").value.trim().toLowerCase();
  for (const [list, projects, createRow] of [
    [websiteList, websites, createWebsiteRow],
    [repoList, otherProjects, createRepoRow]
  ]) {
    list.replaceChildren();
    const matches = projects.filter(project =>
      [project.name, project.type, project.url].join(" ").toLowerCase().includes(query)
    );
    matches.forEach(project => list.appendChild(createRow(project)));
    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "project-empty";
      empty.textContent = "No matching projects.";
      list.appendChild(empty);
    }
  }
}

document.getElementById("projectSearch").addEventListener("input", renderProjects);
renderProjects();
