// Filter the write-ups list by kind.
const filter = document.querySelector(".filter");
if (filter) {
  filter.hidden = false;
  filter.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    filter.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    let shown = 0;
    document.querySelectorAll(".register li").forEach(li => { li.hidden = !!b.dataset.filter && li.dataset.kind !== b.dataset.filter; if (!li.hidden) shown++; });
    document.getElementById("none").hidden = shown > 0;
  });
}
// List public repositories. If GitHub can't be reached, the plain link stays.
const box = document.getElementById("repos");
if (box) {
  fetch(`https://api.github.com/users/${encodeURIComponent(box.dataset.user)}/repos?sort=pushed&per_page=30`)
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(repos => {
      const own = repos.filter(r => !r.fork && !r.archived && !/\.github\.io$/i.test(r.name)).slice(0, 6);
      if (!own.length) return;
      const ul = document.createElement("ul"); ul.className = "repos";
      for (const r of own) {
        const li = document.createElement("li"), a = document.createElement("a"), p = document.createElement("p");
        a.href = `https://github.com/${encodeURIComponent(box.dataset.user)}/${encodeURIComponent(r.name)}`; a.textContent = r.name;
        const when = new Date(r.pushed_at).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
        p.textContent = [r.description, [r.language, `updated ${when}`].filter(Boolean).join(", ")].filter(Boolean).join(" · ");
        li.append(a, p); ul.append(li);
      }
      box.prepend(ul);
    }).catch(() => {});
}
