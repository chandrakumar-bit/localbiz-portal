// Shared header and footer, injected on every page so you only edit them here.
{
  const pages = [
    ["index.html", "Home"], ["explore.html", "Explore shops"], ["register.html", "List your business"],
    ["dashboard.html", "Vendor dashboard"], ["admin.html", "Verification"], ["about.html", "About the project"]
  ];
  const here = location.pathname.split("/").pop() || "index.html";
  const logo = `<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><rect width="34" height="34" rx="9" fill="#c2185b"/><path d="M6 13h22l-2-5H8z" fill="#ffb300"/><path d="M8 15h18v11H8z" fill="#fff"/><path d="M14 19h6v7h-6z" fill="#c2185b"/></svg>`;
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="top"><div class="wrap">
      <a class="brand" href="index.html">${logo}<span>Namma Angadi</span></a>
      <button class="btn alt sm menu" aria-expanded="false" aria-controls="nav">Menu</button>
      <nav class="nav" id="nav">${pages.map(([h, t]) => `<a href="${h}" class="${h === here ? "on" : ""}">${t}</a>`).join("")}</nav>
    </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer><div class="wrap">
      <div><b style="font-family:var(--head);font-size:18px;color:#fff">Namma Angadi</b><br>
        Local Business Promotion and Market Analytics Portal<br>
        SDC Community Based Project 2026–27 · Dept. of CSE, Bangalore Institute of Technology<br>Guide: Nethravathy V</div>
      <div>Supports UN SDG 8 (Decent Work &amp; Economic Growth)<br>and SDG 11 (Sustainable Cities &amp; Communities)<br>
        <a href="about.html">About the team</a></div>
    </div></footer>`);
  const btn = document.querySelector(".menu"), nav = document.getElementById("nav");
  btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
}
