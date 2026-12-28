interface Party {
  title: string;
  icon: string;
  /** Shown as is, for example "23. juni - 3. juli". */
  date: string;
  days: number;
}

interface Season {
  year: number;
  registrationOpensAt: string;
  /** How `registrationOpensAt` is written on the site. Change both together. */
  registrationOpensLabel: string;
  registrationDeadlineAt: string;
  endsAt: string;
  /**
   * The full docs.google.com form URL, ending in "/viewform?embedded=true".
   * Registration stays closed while this is null, whatever the dates say.
   */
  registrationFormUrl: string | null;
  /** While this is empty, the site shows `partiesPendingNote` instead. */
  parties: Party[];
  partiesPendingNote: string;
}

export const season: Season = {
  year: 2027,
  // TODO: confirm the time of day.
  registrationOpensAt: "2026-12-31T12:00:00+01:00",
  registrationOpensLabel: "nyttårsaften kl. 12:00",
  // TODO: placeholder, confirm the deadline.
  registrationDeadlineAt: "2027-06-01T23:59:59+02:00",
  // TODO: placeholder, set to the end of the last party.
  endsAt: "2027-08-31T23:59:59+02:00",
  // TODO: add the 2027 form.
  registrationFormUrl: null,
  // TODO: add the 2027 parties.
  parties: [],
  partiesPendingNote:
    "Det blir tre partier, på 8, 10 og 12 dager. Datoene kommer snart!",
};
