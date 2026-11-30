import "./style.css";
import { rows } from "./data/load.js";
import {
  contour,
  mismatch,
  moodJourney,
  mosaic,
} from "./charts/dashboardCharts.js";

const byId = (id) => document.getElementById(id);

const unique = (key) =>
  [...new Set(rows.map((row) => row[key]).filter(Boolean))].sort();

const genres = unique("genre");

const controls = {
  person: ["All listeners", unique("person")],
  activity: ["All activities", unique("activity")],
  genre: ["All genres", genres],
  lyrics: ["With or without lyrics", ["Yes", "No"]],
};

const fresh = () => ({
  person: null,
  activity: null,
  genre: null,
  lyrics: null,
  gap: null,
  demand: null,
  need: null,
  moodBefore: null,
  moodAfter: null,
});

let state = fresh();

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const motion = {
  duration: 320,
  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
};
const dotSelector = "circle[data-motion-key]";

function filtered(skip = []) {
  const filters = Object.entries(state).filter(
    ([key, value]) => value !== null && !skip.includes(key),
  );

  return rows.filter((row) =>
    filters.every(([key, value]) => row[key] === value),
  );
}

function update(patch) {
  state = { ...state, ...patch };
  render();
}

function toggle(patch) {
  const alreadySelected = Object.entries(patch).every(
    ([key, value]) => state[key] === value,
  );

  update(
    alreadySelected
      ? Object.fromEntries(Object.keys(patch).map((key) => [key, null]))
      : patch,
  );
}

const keyLabel = {
  person: (value) => value,
  activity: (value) => value,
  genre: (value) => value,
  lyrics: (value) => (value === "Yes" ? "With lyrics" : "No lyrics"),
  gap: (value) => `Gap ${value > 0 ? "+" : ""}${value}`,
  demand: (value) => `${value} demand`,
  need: (value) => `Focus required ${value}`,
  moodBefore: (value) => `Before: ${value}`,
  moodAfter: (value) => `After: ${value}`,
};

for (const [key, [placeholder, values]] of Object.entries(controls)) {
  const select = byId(key);
  select.add(new Option(placeholder, ""));

  for (const value of values) {
    select.add(new Option(keyLabel[key](value), value));
  }

  select.addEventListener("change", () => {
    update({ [key]: select.value || null });
  });
}

byId("reset").addEventListener("click", () => {
  state = fresh();
  render();
});

function replaceChart(id, next) {
  const container = byId(id);
  const previous = container.firstElementChild;

  if (!previous || reduceMotion.matches) {
    container.replaceChildren(next);
    return;
  }

  // Capture dots where they are currently drawn, even mid-animation.
  const positions = new Map(
    [...previous.querySelectorAll(dotSelector)].map((dot) => {
      const rect = dot.getBoundingClientRect();
      return [
        dot.dataset.motionKey,
        { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
      ];
    }),
  );

  container.replaceChildren(next);

  const dots = next.querySelectorAll(dotSelector);

  for (const dot of dots) {
    const start = positions.get(dot.dataset.motionKey);
    const matrix = dot.getScreenCTM();

    if (!start || !matrix) {
      dot.animate([{ opacity: 0 }, { opacity: 1 }], motion);
      continue;
    }

    const localStart = new DOMPoint(start.x, start.y)
      .matrixTransform(matrix.inverse());
    const dx = localStart.x - dot.cx.baseVal.value;
    const dy = localStart.y - dot.cy.baseVal.value;

    if (Math.hypot(dx, dy) < 0.5) continue;

    dot.animate(
      [
        { transform: `translate(${dx}px, ${dy}px)` },
        { transform: "translate(0, 0)" },
      ],
      motion,
    );
  }

  const fadeTargets = dots.length
    ? next.querySelectorAll(".contour-edge, .contour-ring, .series-line")
    : [next];

  for (const target of fadeTargets) {
    const opacity = Number(getComputedStyle(target).opacity);

    target.animate(
      [{ opacity: opacity * 0.35 }, { opacity }],
      { duration: 240, easing: "ease-out" },
    );
  }
}

function render() {
  for (const key of Object.keys(controls)) {
    byId(key).value = state[key] ?? "";
  }

  const count = filtered().length;
  byId("session-count").textContent =
    `${count.toLocaleString()} matching ${count === 1 ? "session" : "sessions"}`;

  const chips = byId("chips");
  chips.replaceChildren();

  for (const [key, value] of Object.entries(state)) {
    if (value === null) continue;

    const label = keyLabel[key](value);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.textContent = `${label} ×`;
    chip.setAttribute("aria-label", `Clear ${label}`);
    chip.addEventListener("click", () => update({ [key]: null }));
    chips.append(chip);
  }

  replaceChart(
    "contour",
    contour(filtered(["genre"]), genres, state, toggle),
  );

  replaceChart(
    "mismatch",
    mismatch(filtered(["gap", "demand"]), state, toggle),
  );

  replaceChart(
    "faces",
    moodJourney(filtered(["moodBefore", "moodAfter"]), state, toggle),
  );

  replaceChart(
    "mosaic",
    mosaic(filtered(["need", "lyrics"]), state, toggle),
  );
}

render();