import { part1 } from "./templates/part1.js";
import { part2 } from "./templates/part2.js";
import { part3 } from "./templates/part3.js";
import { part4 } from "./templates/part4.js";
import { part5 } from "./templates/part5.js";

// Combine all template batches into a single catalog.
// To grow the library toward 100+ pages, add more files under seed/templates/
// following the same shape, then import + spread them here.
const pagesData = [...part1, ...part2, ...part3, ...part4, ...part5];

export default pagesData;
