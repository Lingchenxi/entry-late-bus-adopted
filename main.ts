// Bus adopted a pigeon.
// Sixteen candidates were written and compared this round.
// The chosen line uses a concrete scene with an unexpected turn.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: pigeon adoption kept as hook.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Sorry I'm late — my bus adopted a pigeon at 8th Street and we all had to wait while it decided if this was its stop.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked under the character cap.
