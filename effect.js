document.body.style.background = "#f2f2f2";
function gradient(x, y, X, Y, ...colors) {
  const g = c.createLinearGradient(x, y, X, Y);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function glow(x, y, r, light, dark) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, light);
  g.addColorStop(1, dark);
  return g;
}
function shadow(blur = 0, y = 0, color = "#0004") {
  c.shadowColor = blur ? color : "transparent";
  c.shadowBlur = blur;
  c.shadowOffsetY = y;
}
function stroke(points, color, width = 1) {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineJoin = c.lineCap = "round";
  c.stroke();
}
function cable(x, y, dx, dy, swing) {
  const path = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    return [
      x + dx * t + swing * sin(t * Math.PI),
      y + dy * t - 30 * sin(t * Math.PI),
    ];
  });
  stroke(path, "#161619", 6);
  stroke(
    path.map(([x, y]) => [x, y - 1]),
    "#555",
    1.5,
  );
}
function metal(y, h) {
  return gradient(0, y, 0, y + h, "#fff", "#b5b5b7", "#f4f4f5", "#88898b");
}
let entry = "",
  press = -1,
  depth = 0,
  swing = 0,
  celebrate = 0;
function hit(i) {
  press = i;
  depth = 10;
  entry = (entry + "2027"[i]).slice(-4);
  celebrate = entry === "2027" ? 2 : 0;
}
window.addEventListener("keydown", (e) => {
  if ("207".includes(e.key) && !e.repeat)
    hit(e.key === "2" && entry.endsWith("20") ? 2 : "2027".indexOf(e.key));
});
run(
  380,
  380,
  (dt, time) => {
    depth *= exp(-dt * 7);
    swing = mix(swing, depth, 1 - exp(-dt * 5));
    celebrate = max(0, celebrate - dt);
    c.translate(190, 190 + depth * 0.55);
    c.rotate(-0.12);
    c.lineCap = "round";
    c.strokeStyle = "#242427";
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(-68, -74);
    c.bezierCurveTo(-40, -145 - swing * 3, 48, -76, 163, -94);
    c.stroke();
    c.beginPath();
    c.moveTo(-93, 40);
    c.bezierCurveTo(-253, 56, 2, 159 + swing * 5, 106, 62);
    c.stroke();
    function shell(y, h) {
      shadow(18, 12);
      box(-115, y + 9, 230, h, 19, "#47474b");
      shadow();
      box(-115, y, 230, h, 18, metal(y, h));
      box(
        -112,
        y + 2,
        224,
        h - 6,
        16,
        gradient(-112, y, 112, y + h, "#999", "#eee", "#aaa"),
      );
    }
    shell(-78, 78);
    box(-105, -69, 210, 59, 11, "#161618");
    for (let y = -65; y < -14; y += 4)
      for (let x = -100; x < 103; x += 4) dot(x, y, 1, "#333");
    shadow(6, 0, "#ffefbc88");
    text(
      celebrate > 0 || !entry ? "HAPPY NEW YEAR" : entry.split("").join(" "),
      0,
      -40,
      celebrate > 0 || !entry ? 19 : 42,
      celebrate ? "#c9ff52" : "#fff",
      500,
    );
    shadow();
    shell(13, 65);
    for (let i = 0; i < 4; i++) {
      const x = -100 + i * 51,
        y = 9 + (press === i ? depth : 0);
      shadow(5, 4);
      box(x, 26, 47, 41, 9, i % 2 ? "#9b397a" : "#68872d");
      shadow();
      box(
        x,
        y,
        47,
        42,
        10,
        gradient(
          x,
          y,
          x + 25,
          y + 42,
          ...(i % 2
            ? ["#ffeafa", "#f38edf", "#e562bd"]
            : ["#f6ffdc", "#c6ef6e", "#aad832"]),
        ),
      );
      text("2027"[i], x + 23, y + 20, 26, "#272822", 500);
    }
    if (celebrate)
      for (let i = 0; i < 54; i++) {
        let a = i * 2.4,
          r = 95 + (2 - celebrate) * (40 + (i % 10) * 5);
        box(r * cos(a), r * sin(a), 4, 7, 1, i % 2 ? "#ff77bd" : "#9cc93c");
      }
  },
  (t, x, y) => {
    let u = x - 190,
      v = y - 190;
    if (t === "start" && abs(u) < 107 && abs(v + 0.12 * u - 40) < 36)
      hit(clamp(floor((u - 0.12 * v + 102) / 51), 0, 3));
  },
);
