import { tsvParse } from "d3-dsv";
import raw from "./music.tsv?raw";

export const rows = tsvParse(raw.replace(/^\uFEFF/, ""));