// Generated from components/game/challenges.jsx by npm run build.
function puzzle(a) {
  if (!a.core || a.solved || a.m !== p.active || leader() && !missionIsland() || !here(a.site) || !(a.s === 1 || missionIsland() && a.s === 4))
    return;
  const challenge = /* @__PURE__ */ BloomoraUI.h(RepairChallenge, { task: a });
  if (missionIsland()) return gameStage(a, challenge);
  modal(esc(a.title), challenge);
}
function RepairChallenge({ task }) {
  const [step, setStep] = BloomoraUI.useState(0);
  const [bearing, setBearing] = BloomoraUI.useState(3);
  const [note, setNote] = BloomoraUI.useState(
    t("Bermain sebagai ", "Playing as ") + esc(me.name)
  );
  const [solved, finish] = BloomoraUI.useState(false);
  const { part } = task;
  const degrees = (bearing % 8 + 8) % 8 * 45;
  const end = part === 0 ? 3 : 5;
  const tips = [
    t(
      "Ketuk tiga papan dari yang terpendek hingga terpanjang.",
      "Tap the three boards from shortest to longest."
    ),
    t(
      "Putar kemudi sampai penunjuk merah mengarah ke utara.",
      "Turn the wheel until the red marker points north."
    ),
    t(
      "Jahit kain dengan mengetuk lubang 1 sampai 5 secara berurutan.",
      "Stitch the cloth by tapping holes 1 to 5 in order."
    )
  ];
  BloomoraUI.useEffect(() => {
    if (!solved) return;
    const timer = setTimeout(
      () => {
        if (!doc.open || !task.solved || p.active !== task.m) return;
        missionIsland() ? confirmStage(task) : reportForm(task);
      },
      stillMode() ? 0 : 520
    );
    return () => clearTimeout(timer);
  }, [solved, task]);
  function attempt(k) {
    if (task.solved || task.m !== p.active || !here(task.site) || !p.tasks.includes(task) || ![1, 4].includes(task.s))
      return;
    if (part === 1) {
      const next = bearing + k;
      setBearing(next);
      setNote(t("Sasaran 0°", "Target 0°"));
      sound();
      if (next % 8) return;
    } else {
      if (k !== step)
        return setNote(
          part === 0 ? t("Coba papan yang lebih pendek.", "Try a shorter board.") : t("Lanjut ke lubang ", "Next hole is ") + (step + 1)
        );
      setStep(step + 1);
      setNote(step + 1 + " / " + end);
      sound(2);
      if (step + 1 < end) return;
    }
    task.solved = true;
    if (!missionIsland()) log(["menyiapkan", "prepared"], parts[part]);
    sound(3);
    finish(true);
  }
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, tips[part]), /* @__PURE__ */ BloomoraUI.h("div", { className: "puzzle job" + part }, part === 0 && [2, 0, 1].map((n, i) => /* @__PURE__ */ BloomoraUI.h(
    "button",
    {
      type: "button",
      key: n,
      disabled: n < step,
      onClick: () => attempt(n),
      className: "plank board" + n,
      "aria-label": t("Papan ", "Board ") + (i + 1) + " · " + [40, 60, 80][n] + " cm"
    },
    /* @__PURE__ */ BloomoraUI.h("span", null),
    /* @__PURE__ */ BloomoraUI.h("span", null)
  )), part === 1 && /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("b", { className: "north" }, t("Utara", "North")), /* @__PURE__ */ BloomoraUI.h(
    "div",
    {
      className: "wheel",
      style: { transform: "rotate(" + 45 * bearing + "deg)" }
    },
    partPic(1),
    /* @__PURE__ */ BloomoraUI.h("em", null)
  ), /* @__PURE__ */ BloomoraUI.h("div", { className: "steer" }, /* @__PURE__ */ BloomoraUI.h(
    "button",
    {
      type: "button",
      className: "soft",
      disabled: solved,
      onClick: () => attempt(-1),
      "aria-label": t("Putar kemudi ke kiri", "Turn helm left")
    },
    I("RotateCcw")
  ), /* @__PURE__ */ BloomoraUI.h("b", { id: "bearing" }, degrees, "°"), /* @__PURE__ */ BloomoraUI.h(
    "button",
    {
      type: "button",
      className: "soft",
      disabled: solved,
      onClick: () => attempt(1),
      "aria-label": t("Putar kemudi ke kanan", "Turn helm right")
    },
    I("RotateCw")
  ))), part === 2 && /* @__PURE__ */ BloomoraUI.h("div", { className: "sailcloth" }, /* @__PURE__ */ BloomoraUI.h("svg", { viewBox: "0 0 240 176" }, /* @__PURE__ */ BloomoraUI.h(
    "path",
    {
      d: "M120 0L127 35 110 60 126 90 110 118 124 176",
      fill: "none",
      stroke: "#bc8956",
      strokeWidth: "4",
      strokeDasharray: "4 4"
    }
  ), /* @__PURE__ */ BloomoraUI.h(
    "polyline",
    {
      id: "threadPath",
      fill: "none",
      stroke: "#187c72",
      strokeWidth: "5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      points: Array.from(
        { length: step },
        (_, i) => [i % 2 ? 161 : 79, 24 + i * 32].join(",")
      ).join(" ")
    }
  )), [0, 1, 2, 3, 4].map((i) => /* @__PURE__ */ BloomoraUI.h(
    "button",
    {
      type: "button",
      key: i,
      disabled: i < step,
      className: "eyelet e" + i,
      "aria-label": t("Lubang ", "Hole ") + (i + 1),
      onClick: () => attempt(i)
    },
    i + 1
  )))), /* @__PURE__ */ BloomoraUI.h("div", { className: "puzzleNote", role: "status" }, solved ? /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("CircleCheck", 20), " ", missionIsland() ? material(part) : tr(parts[part]), t(" siap", " ready")) : note));
}
function play() {
  modal(t("Pasangan Mochi", "Mochi Match"), /* @__PURE__ */ BloomoraUI.h(MemoryGame, null));
  game = "match";
}
function shuffledDeck() {
  const deck = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5];
  for (let i = 11; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
function MemoryGame() {
  const [deck] = BloomoraUI.useState(shuffledDeck);
  const [faces, turn] = BloomoraUI.useState([]);
  const [pairs, match] = BloomoraUI.useState([]);
  const [moves, move] = BloomoraUI.useState(0);
  BloomoraUI.useEffect(() => {
    if (faces.length !== 2) return;
    const timer = setTimeout(() => turn([]), 750);
    return () => clearTimeout(timer);
  }, [faces]);
  function flip(i) {
    if (game !== "match" || faces.length === 2 || faces.includes(i) || pairs.includes(i))
      return;
    if (!faces.length) return turn([i]);
    move(moves + 1);
    const first = faces[0];
    if (deck[first] !== deck[i]) return turn([first, i]);
    turn([]);
    match([...pairs, first, i]);
    if (pairs.length === 10) {
      me.gold += 15;
      log(["menang Pasangan Mochi", "won Mochi Match"], "+15");
      render();
      modal(
        t("Kamu menang!", "You won!"),
        /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("div", { className: "victory" }, prop(6, 140), /* @__PURE__ */ BloomoraUI.h("h2", null, "+15 ", coin), /* @__PURE__ */ BloomoraUI.h("p", null, moves + 1, " ", t("langkah", "moves"), " · ", esc(me.name))), /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, btn("play", t("Main lagi", "Play again"), "soft"), btn(
          "shop",
          /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Store"), t("Ke toko", "Shop")),
          "green"
        )))
      );
      celebrate();
    }
  }
  return /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, /* @__PURE__ */ BloomoraUI.h("p", null, t(
    "Temukan 6 pasang teman pulau. Menang untuk mendapatkan 15 koin!",
    "Match 6 pairs of island friends to earn 15 coins!"
  )), /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, /* @__PURE__ */ BloomoraUI.h("b", { id: "moves" }, moves, " ", t("langkah", moves === 1 ? "move" : "moves")), /* @__PURE__ */ BloomoraUI.h("b", { id: "pairs" }, pairs.length / 2, " / 6")), /* @__PURE__ */ BloomoraUI.h("div", { className: "memory" }, deck.map((n, i) => {
    const found = pairs.includes(i), face = found || faces.includes(i);
    return /* @__PURE__ */ BloomoraUI.h(
      "button",
      {
        key: i,
        type: "button",
        className: found ? "match" : face ? "face" : "back",
        onClick: () => flip(i),
        "aria-label": face ? "Avatar " + (n + 1) : t("Kartu ", "Card ") + (i + 1)
      },
      face ? sprite(n, 64) : I("Sprout", 30)
    );
  })), /* @__PURE__ */ BloomoraUI.h("div", { className: "spread" }, btn(
    "explore",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("Compass"), t("Pulau", "Island")),
    "soft"
  ), btn(
    "play",
    /* @__PURE__ */ BloomoraUI.h(BloomoraUI.Fragment, null, I("RotateCcw", 16), t("Ulang", "Restart")),
    "link"
  )));
}
