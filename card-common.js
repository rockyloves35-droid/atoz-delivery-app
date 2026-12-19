/* A to Z thank-you card — one layout used by the app (animated) and by card.html (picture to share) */
(function (g) {
  var L = {
    1: {key: "WELCOME", te: "బ్రాంజ్", badge: "★", text: "#14532d", muted: "#57534e", accent: "#b45309", thank: "#a16207", ribbon: "#3f2d05", ribbonY: 1857, name: ["#92400e", "#d97706", "#facc15", "#b45309", "#78350f"], conf: ["#16a34a", "#f59e0b", "#facc15"]},
    2: {key: "SILVER", te: "సిల్వర్", badge: "★", text: "#f8fafc", muted: "#cbd5e1", accent: "#e2e8f0", thank: "#e5e7eb", ribbon: "#1f2937", ribbonY: 1859, name: ["#9ca3af", "#ffffff", "#d1d5db", "#ffffff", "#9ca3af"], conf: ["#e5e7eb", "#ffffff", "#94a3b8"]},
    3: {key: "GOLD", te: "గోల్డ్", badge: "★", text: "#fef3c7", muted: "#e7d9a6", accent: "#fcd34d", thank: "#fcd34d", ribbon: "#3f2d05", ribbonY: 1852, name: ["#b45309", "#fde68a", "#facc15", "#fff7d6", "#ca8a04"], conf: ["#facc15", "#fde68a", "#f59e0b"]},
    4: {key: "PLATINUM", te: "ప్లాటినం", badge: "★", text: "#eafffb", muted: "#9fd6cd", accent: "#a7f3e4", thank: "#c9fff4", ribbon: "#10302b", ribbonY: 1859, name: ["#5eead4", "#ffffff", "#99f6e4", "#ffffff", "#2dd4bf"], conf: ["#ffffff", "#99f6e4", "#5eead4"]},
    5: {key: "DIAMOND", te: "డైమండ్", badge: "★", text: "#e0f2fe", muted: "#93c5fd", accent: "#bae6fd", thank: "#bae6fd", ribbon: "#1e293b", ribbonY: 1834, name: ["#93c5fd", "#ffffff", "#a5f3fc", "#ffffff", "#60a5fa"], conf: ["#ffffff", "#a5f3fc", "#93c5fd"]},
    6: {key: "KOHINOOR", te: "కోహినూర్", badge: "★", text: "#fde68a", muted: "#a8a29e", accent: "#fbbf24", thank: "#fbbf24", ribbon: "#3f2d05", ribbonY: 1852, name: ["#a16207", "#fde68a", "#f59e0b", "#fffbeb", "#b45309"], conf: ["#fbbf24", "#fde68a", "#ffffff"]}
  };
  // the words on the card, top to bottom (y = centre line on the 1080×1920 picture)
  function lines(c) {
    var lv = L[c.l] || L[1];
    var badge = c.up ? "🎉 అభినందనలు! మీరు ఇప్పుడు " + lv.badge + " " + lv.te : (c.l == 1 ? "🌱 A to Z కుటుంబంలోకి స్వాగతం" : lv.badge + " " + lv.te);
    return [
      {id: "thank", y: 520, t: "Thank You", f: "400 92px 'Great Vibes', cursive", c: lv.thank},
      {id: "badge", y: 640, t: badge, f: "700 46px 'Baloo Tammudu 2', sans-serif", c: lv.accent, w: 940},
      {id: "name", y: 830, t: c.n || "", f: "800 {s}px 'Baloo Tammudu 2', sans-serif", max: 128, w: 820, grad: lv.name},
      {id: "garu", y: 950, t: "గారు", f: "700 52px 'Baloo Tammudu 2', sans-serif", c: lv.text},
      {id: "l1", y: 1110, t: "మీ ఆర్డర్‌కి హృదయపూర్వక ధన్యవాదాలు!", f: "800 52px 'Baloo Tammudu 2', sans-serif", c: lv.text, w: 880},
      {id: "l2", y: 1200, t: "A to Z ని నమ్మి ఆర్డర్ చేసినందుకు సంతోషం 😊", f: "600 44px 'Baloo Tammudu 2', sans-serif", c: lv.text, w: 880},
      {id: "l3", y: 1290, t: "మళ్లీ కలుద్దాం — ఏది కావాలన్నా", f: "600 42px 'Baloo Tammudu 2', sans-serif", c: lv.text, w: 880},
      {id: "l4", y: 1350, t: "ఒక్క మాట చెప్పండి చాలు", f: "600 42px 'Baloo Tammudu 2', sans-serif", c: lv.text, w: 880},
      {id: "meta", y: 1470, t: (c.o ? c.o + "వ ఆర్డర్ · " : "") + (c.d || ""), f: "600 34px 'Baloo Tammudu 2', sans-serif", c: lv.muted},
      {id: "smile", y: 1600, t: "మీ ముఖంలో చిరునవ్వే మా సంతోషం", f: "800 46px 'Baloo Tammudu 2', sans-serif", c: lv.accent, w: 880},
      {id: "brand", y: lv.ribbonY + 3, t: "A to Z Delivery · కొల్లూరు", f: "800 30px 'Baloo Tammudu 2', sans-serif", c: lv.ribbon, w: 330}
    ];
  }
  var mc = null;
  function fit(x) {   // the font for this line, shrunk until it fits its width
    if (!x.max) return x.f;
    mc = mc || document.createElement("canvas").getContext("2d");
    var s = x.max; for (; s > 48; s -= 4) { mc.font = x.f.replace("{s}", s); if (mc.measureText(x.t).width <= x.w) break; }
    return x.f.replace("{s}", s);
  }
  function draw(ctx, img, c) {   // the shareable picture
    ctx.drawImage(img, 0, 0, 1080, 1920);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    lines(c).forEach(function (x) {
      ctx.font = fit(x);
      if (x.grad) {
        var w = ctx.measureText(x.t).width, gr = ctx.createLinearGradient(540 - w / 2, 0, 540 + w / 2, 0);
        x.grad.forEach(function (col, i) { gr.addColorStop(i / (x.grad.length - 1), col); });
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 18; ctx.shadowOffsetY = 4; ctx.fillStyle = gr; ctx.fillText(x.t, 540, x.y); ctx.restore();
      } else {
        ctx.fillStyle = x.c;
        if (x.w) { var s = 1, mw = ctx.measureText(x.t).width; if (mw > x.w) s = x.w / mw; ctx.save(); ctx.translate(540, x.y); ctx.scale(s, 1); ctx.fillText(x.t, 0, 0); ctx.restore(); }
        else ctx.fillText(x.t, 540, x.y);
      }
    });
  }
  g.AZCard = {L: L, lines: lines, fit: fit, draw: draw};
})(window);
