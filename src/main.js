import { rows } from "./data/load.js";

console.log("Listening sessions:", rows.length);
console.log("Column headers:", rows.columns);
console.table(rows.slice(0, 5));