import { tsvParse } from "d3-dsv";
import source from "./music.txt?raw";

const text = (value) => String(value ?? "").trim();

function rating(value) {
  const n = Number(text(value));
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : null;
}

export const rows = tsvParse(source.replace(/^\uFEFF/, ""))
  .map((record) => {
    const energy = rating(record["Perceived song energy"]);
    const wanted = rating(record["Music energy wanted"]);
    const need = rating(record["Focus required"]);
    const lyrics = text(record["Lyrics present"]).toLowerCase();

    return {
      person: text(record["Participant ID"]),
      activity: text(record.Activity),
      genre: text(record.Genre),
      lyrics: lyrics === "yes" ? "Yes" : lyrics === "no" ? "No" : null,
      energy,
      need,
      focus: rating(record["Perceived effect on focus"]),
      gap: energy === null || wanted === null ? null : energy - wanted,
      demand: need === null ? null : need <= 2 ? "Low" : need >= 4 ? "High" : "Medium",
      moodBefore: text(record["Mood_Before_Listening"]) || null,
      moodAfter: text(record["Mood_After_Listening"]) || null,
    };
  })
  .filter((row) => row.person && row.activity);