import { describe, expect, it } from "vitest";
import { prInfo } from "./util";

describe("prInfo", () => {
  it("maps cycling PRs to proper labels, kinds, sports, and distances", () => {
    expect(prInfo("longest_ride")).toEqual({
      label: "Longest ride",
      kind: "distance",
      sport: "ride",
      distance: null,
    });
    expect(prInfo("ride_biggest_climb")).toEqual({
      label: "Biggest climb",
      kind: "elevation",
      sport: "ride",
      distance: null,
    });
    expect(prInfo("ride_max_power_20min")).toEqual({
      label: "Max avg power (20 min)",
      kind: "power",
      sport: "ride",
      distance: null,
    });
    expect(prInfo("ride_40k")).toEqual({
      label: "40 km",
      kind: "time",
      sport: "ride",
      distance: 40000,
    });
  });

  it("maps step streaks, active time, and swim PRs", () => {
    expect(prInfo("longest_step_streak")).toEqual({
      label: "Longest step streak",
      kind: "days",
      sport: "walk",
      distance: null,
    });
    expect(prInfo("current_step_streak")).toEqual({
      label: "Current step streak",
      kind: "days",
      sport: "walk",
      distance: null,
    });
    expect(prInfo("most_active_seconds_day")).toEqual({
      label: "Most active time in a day",
      kind: "time",
      sport: "walk",
      distance: null,
    });
    expect(prInfo("longest_swim")).toEqual({
      label: "Longest swim",
      kind: "distance",
      sport: "swim",
      distance: null,
    });
    expect(prInfo("swim_100yd")).toEqual({
      label: "100 yd",
      kind: "time",
      sport: "swim",
      distance: 91.44,
    });
  });

  it("maps strength weight PRs and wheelchair PRs", () => {
    expect(prInfo("strength_squat")).toEqual({
      label: "Squat",
      kind: "weight",
      sport: "strength",
      distance: null,
    });
    expect(prInfo("strength_dumbbell_bench_press")).toEqual({
      label: "Dumbbell bench press",
      kind: "weight",
      sport: "strength",
      distance: null,
    });
    expect(prInfo("most_pushes_day")).toEqual({
      label: "Most pushes in a day",
      kind: "pushes",
      sport: "other",
      distance: null,
    });
    expect(prInfo("longest_wheelchair_push")).toEqual({
      label: "Longest wheelchair push",
      kind: "distance",
      sport: "other",
      distance: null,
    });
    expect(prInfo("wheelchair_5k")).toEqual({
      label: "Wheelchair 5 km",
      kind: "time",
      sport: "other",
      distance: 5000,
    });
  });

  it("falls back cleanly for unknown PR type ids", () => {
    expect(prInfo("pr_type_99")).toEqual({
      label: "Pr type 99",
      kind: "number",
      sport: null,
      distance: null,
    });
  });
});
