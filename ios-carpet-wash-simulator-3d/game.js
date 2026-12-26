// Rub the dirt off the carpet. The canvas holds the dirty picture; rubbing makes it see-through. Taken over from the page of the car wash game.
(function () {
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
    stroke({ x: 760, y: 120 }, { x: 820, y: 720 }, 110); // one clean stripe shows what to do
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
  dirty.src = mud.dataset.src;
})();
