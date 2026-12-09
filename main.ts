// The First $1,000 Playbook
// make.fun bounty entry: a program that writes the playbook to
// /output/entry.txt.
//
// The playbook itself is the entry, so the program holds it as a fixed
// string and writes it out byte for byte on every run. Nothing is random,
// nothing is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Day 1: pick one painful, repeatable job small businesses hate — missed-call follow-up. Day 2: build a one-page offer: an AI agent that answers, books, and texts back within 60 seconds, on a $20/month tool stack. Days 3-4: cold-email 100 local clinics, salons, and plumbers with a 60-second demo video; charge $500 setup + $250/month. Day 5: close two clients — $1,000 in setup fees, paid by card link before any work starts. Days 6-7: onboard both, switch them on, and collect the first monthly payments. Startup cost: under $50. The money lands in week one because you charge setup up front, not after delivery.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
