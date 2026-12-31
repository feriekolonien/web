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
  registrationOpensAt: "2026-12-31T12:00:00+01:00",
  registrationOpensLabel: "nyttårsaften kl. 12:00",
  registrationDeadlineAt: "2027-04-01T23:59:59+02:00",
  endsAt: "2027-08-05T23:59:59+02:00",
  registrationFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfwFwb8-LYmFrs6pjFQMFVixGdHA-LdaGrFwQTc_viNQWXYjg/viewform?embedded=true",
  parties: [
    { title: "1. parti", icon: "🦀", date: "27. juni - 4. juli", days: 8 },
    { title: "2. parti", icon: "☀️", date: "9. juli - 18. juli", days: 10 },
    { title: "3. parti", icon: "🐚", date: "25. juli - 5. august", days: 12 },
  ],
  partiesPendingNote: "Datoene for sommerens partier kommer snart!",
};
