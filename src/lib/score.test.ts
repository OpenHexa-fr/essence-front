import assert from "node:assert/strict";
import { test } from "node:test";

import { computeScore, labelBestStations } from "./score.ts";

const station = (stationId: string, price: number | null, distanceKm: number | null) => ({
  stationId,
  price,
  distanceKm,
  updatedAt: null,
});

test("chaque badge va à la meilleure station du critère, où qu'elle soit classée", () => {
  const labels = labelBestStations([station("a", 1.8, 3), station("b", 1.7, 5), station("c", 1.9, 1)]);
  assert.deepEqual([...labels], [["b", "Meilleur prix"], ["c", "Le plus proche"]]);
});

test("sans position ni date, seul le prix est récompensé", () => {
  assert.deepEqual([...labelBestStations([station("a", null, null), station("b", 1.7, null)])], [["b", "Meilleur prix"]]);
});

test("à prix proche, la station voisine passe devant la moins chère mais lointaine", () => {
  const loin = computeScore(1.7, 1.7, 10, 10, null)!;
  const pres = computeScore(1.75, 1.7, 1, 10, null)!;
  assert.ok(pres.score > loin.score, `${pres.score} <= ${loin.score}`);
  assert.equal(computeScore(null, 1.7, 1, 10, null), null);
});
