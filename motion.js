// All the movement on the page. Everything still works with animations turned off.
{
  const $ = (id) => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = $("hero"), top = document.querySelector(".top"), make = $("make");
  const clamp = (n) => Math.min(1, Math.max(0, n)), part = (p, a, b) => clamp((p - a) / (b - a));

  // Things that rise into view
  const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { threshold: 0.15 });
  const watch = () => document.querySelectorAll(".rise,.item,.word").forEach((el) => {
    if (el.classList.contains("item")) el.style.setProperty("--n", [...el.parentNode.children].indexOf(el) % 3);
    seen.observe(el);
  });
  document.addEventListener("listed", watch); watch();

  const steps = [...document.querySelectorAll("#steps li")]; let step = -1;
  // Scrape the black off, line by line, while the toast gets smaller
  function scene(p) {
    const a = part(p, 0.2, 0.78), n = 7, k = Math.min(n - 1, Math.floor(a * n)), t = a >= 1 ? 1 : a * n - k, s = 1.02 - part(p, 0.44, 0.84) * 0.78, y0 = 50 + a * 300;
    $("tt").setAttribute("transform", `translate(300 ${486 - part(p, 0.44, 0.84) * 4}) scale(${s})`); $("tp").setAttribute("d", `M0 ${a > 0 ? y0 : 0}H400V400H0Z`); $("bu").style.opacity = part(p, 0.88, 0.93);
    const on = a > 0 && a < 1, kx = 300 + (k % 2 ? 1 : -1) * (1 - 2 * t) * 130 * s, ky = 486 + (y0 - 350) * s; $("kn").setAttribute("transform", on ? `translate(${kx - 40} ${ky}) rotate(-14)` : a >= 1 ? "translate(400 560) rotate(-6)" : "translate(430 540) rotate(-6)");
    let h = ""; const m = Math.floor(a * 90); for (let i = 0; i < m; i++) { const u = ((i * 73) % 100) / 100 - 0.5, v = ((i * 41) % 100) / 100; h += `<circle cx="${300 + u * 400}" cy="${498 - v * (1 - Math.abs(u) * 2) * 90 * a + 14}" r="${3 + (i % 4) * 2}"/>`; } $("cr").innerHTML = h;
    h = ""; if (on) for (let i = 0; i < 9; i++) { const v = (p * 14 + i / 9) % 1; h += `<circle cx="${kx + Math.sin(i * 5) * 90 * v}" cy="${ky + v * (500 - ky)}" r="${4 + (i % 3) * 2}"/>`; } $("fa").innerHTML = h;
    $("sm").style.opacity = 1 - part(p, 0.12, 0.24); $("sm").setAttribute("transform", `translate(${Math.sin(p * 60) * 8} ${-p * 160 + 40})`);
  }
  const AT = [0, 0.25, 0.5, 0.77]; // where each step starts, from 0 to 1
  function play(p) {
    scene(p);
    const n = AT.filter((a) => p >= a).length - 1;
    if (n !== step) { step = n; steps.forEach((s, i) => s.classList.toggle("on", i === n)); make.dataset.step = n; }
  }
  function scrolled() {
    if (!still) hero.style.setProperty("--p", clamp(scrollY / (hero.offsetHeight - innerHeight > 9 ? hero.offsetHeight - innerHeight : innerHeight)).toFixed(3));
    top.classList.toggle("solid", scrollY > hero.offsetHeight - 80);
    const r = make.getBoundingClientRect(); play(clamp(-r.top / (r.height - innerHeight)));
  }
  addEventListener("scroll", scrolled, { passive: true }); addEventListener("resize", scrolled); scrolled();

  // Small things follow the pointer a little
  if (!still) hero.addEventListener("pointermove", (e) => {
    hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
    hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
  });

  // The product flies to the order
  document.addEventListener("added", ({ detail: img }) => {
    const open = $("open");
    open.classList.remove("bump"); void open.offsetWidth; open.classList.add("bump");
    if (still || !img) return;
    const a = img.getBoundingClientRect(), b = open.getBoundingClientRect(), f = img.cloneNode();
    f.className = "fly"; f.removeAttribute("loading");
    f.style.cssText = `left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;
    document.body.append(f);
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    f.animate([{ transform: "none" }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 120}px) rotate(180deg) scale(.7)`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) rotate(360deg) scale(.1)`, opacity: 0.4 }], { duration: 750, easing: "ease-in-out" }).onfinish = () => f.remove();
  });
}
