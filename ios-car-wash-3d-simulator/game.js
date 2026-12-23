// Three small things on the game page: rub the mud off, choose a car, compare the engine.
(function () {
  // 1. Rub the mud off. The canvas holds the dirty picture; rubbing makes it see-through.
  var hero = document.getElementById("wash"), mud = document.getElementById("mud"), all = document.getElementById("washall");
  var g = mud.getContext("2d"), dirty = new Image(), washed = false, last = null, timer = 0;
  function dab(x, y, r) {
    var s = g.createRadialGradient(x, y, r * 0.45, x, y, r);
    s.addColorStop(0, "rgba(0,0,0,1)"); s.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = s; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  function stroke(a, b, r) {
    g.globalCompositeOperation = "destination-out";
    var n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / (r * 0.3)));
    for (var i = 0; i <= n; i++) dab(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, r);
  }
  function soil() {
    clearInterval(timer);
    g.globalCompositeOperation = "source-over";
    g.drawImage(dirty, 0, 0, mud.width, mud.height);
    stroke({ x: 700, y: 150 }, { x: 760, y: 640 }, 120); // one clean stripe shows what to do
    washed = false;
  }
  function spot(e) { // screen point to picture point, with object-fit: cover
    var b = mud.getBoundingClientRect(), k = Math.max(b.width / mud.width, b.height / mud.height), p = getComputedStyle(mud).objectPosition.split(" ");
    return { x: (e.clientX - b.left - (b.width - mud.width * k) * parseFloat(p[0]) / 100) / k,
             y: (e.clientY - b.top - (b.height - mud.height * k) * parseFloat(p[1]) / 100) / k, r: Math.max(38, b.width * 0.045) / k };
  }
  hero.addEventListener("pointermove", function (e) {
    if (e.target !== mud) { last = null; return; }
    var p = spot(e); stroke(last || p, p, p.r); last = p;
  });
  hero.addEventListener("pointerdown", function (e) { if (e.target === mud) { last = spot(e); stroke(last, last, last.r); } });
  ["pointerleave", "pointerup", "pointercancel"].forEach(function (n) { hero.addEventListener(n, function () { last = null; }); });
  var washText = all.textContent;
  all.addEventListener("click", function () {
    if (washed) { soil(); all.textContent = washText; return; }
    washed = true; all.textContent = all.dataset.dirty;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { g.clearRect(0, 0, mud.width, mud.height); return; }
    var x = -150;
    timer = setInterval(function () {
      stroke({ x: x, y: -50 }, { x: x - 120, y: mud.height + 50 }, 170);
      x += 60; if (x > mud.width + 300) { clearInterval(timer); g.clearRect(0, 0, mud.width, mud.height); }
    }, 24);
  });
  dirty.onload = function () { soil(); all.hidden = false; };
  dirty.src = IMG + "wash-dirty.webp";

  // 2. Choose a car and its colour
  var pick = document.getElementById("pick"), pic = document.getElementById("carpic"), row = pick.querySelector(".paints");
  function press(group, button) { group.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === button); }); }
  function car(id) {
    row.textContent = "";
    CARS[id].forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.style.background = p[1]; b.setAttribute("aria-label", PAINTS[p[0]]); b.title = PAINTS[p[0]];
      b.onclick = function () { pic.src = IMG + "car-" + id + "-" + p[0] + ".webp"; press(row, b); };
      row.append(b);
    });
    press(row, row.firstChild);
  }
  pick.querySelectorAll("[data-car]").forEach(function (b) {
    b.onclick = function () { press(b.parentNode, b); car(b.dataset.car); pic.alt = b.textContent; row.firstChild.click(); };
  });
  car("sportsuv");

  // 3. Engine before and after
  var box = document.getElementById("compare"), bar = box.querySelector("input");
  function move() { box.style.setProperty("--cut", "calc(24px + (100% - 48px) * " + bar.value / 100 + ")"); }
  bar.addEventListener("input", move); move();
})();
