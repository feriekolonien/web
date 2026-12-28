import { season } from "./season.ts";
import { getSeasonPhase, SEASON_PHASE } from "./assets/season.js";

function assertEquals(actual: unknown, expected: unknown) {
  if (actual !== expected) {
    throw new Error(`Expected ${String(expected)}, got ${String(actual)}`);
  }
}

function assertThrows(fn: () => unknown, message: string) {
  try {
    fn();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes(message)) {
      return;
    }
    throw error;
  }

  throw new Error("Expected function to throw");
}

const summer2026 = {
  registrationOpensAt: "2025-12-24T12:00:00+01:00",
  registrationDeadlineAt: "2026-06-01T23:59:59+02:00",
  endsAt: "2026-08-06T23:59:59+02:00",
  registrationFormUrl: "https://example.com/form",
};

Deno.test("the configured season is valid", () => {
  const opens = new Date(season.registrationOpensAt).getTime();
  const deadline = new Date(season.registrationDeadlineAt).getTime();
  const ends = new Date(season.endsAt).getTime();

  assertEquals(opens < deadline && deadline < ends, true);
  assertEquals(new Date(season.endsAt).getFullYear(), season.year);
  if (season.registrationFormUrl) {
    assertEquals(
      /^https:\/\/docs\.google\.com\/forms\/.+\/viewform\?embedded=true$/
        .test(season.registrationFormUrl),
      true,
    );
  }
});

Deno.test("registration stays closed without a form", () => {
  const withoutForm = { ...summer2026, registrationFormUrl: null };
  assertEquals(
    getSeasonPhase(withoutForm, new Date("2026-01-01T12:00:00+01:00")),
    SEASON_PHASE.BEFORE_REGISTRATION,
  );
  assertEquals(
    getSeasonPhase(withoutForm, new Date("2026-08-07T00:00:00+02:00")),
    SEASON_PHASE.ENDED,
  );
});

Deno.test("season phases change at the configured boundaries", () => {
  assertEquals(
    getSeasonPhase(summer2026, new Date("2025-12-24T11:59:59+01:00")),
    SEASON_PHASE.BEFORE_REGISTRATION,
  );
  assertEquals(
    getSeasonPhase(summer2026, new Date(summer2026.registrationOpensAt)),
    SEASON_PHASE.REGISTRATION_OPEN,
  );
  assertEquals(
    getSeasonPhase(summer2026, new Date("2026-06-02T00:00:00+02:00")),
    SEASON_PHASE.WAITLIST,
  );
  assertEquals(
    getSeasonPhase(summer2026, new Date(summer2026.endsAt)),
    SEASON_PHASE.WAITLIST,
  );
  assertEquals(
    getSeasonPhase(summer2026, new Date("2026-08-07T00:00:00+02:00")),
    SEASON_PHASE.ENDED,
  );
});

Deno.test("season phases reject invalid dates", () => {
  assertThrows(
    () => getSeasonPhase({ ...summer2026, endsAt: "not-a-date" }),
    "Season dates must be valid ISO 8601 date strings",
  );
});
