// Verified Google reviews of Obal's Inn, pulled via the Places API at build
// time (06-10-2026). Only first names are shown. The wall renders 335 burn
// marks, one per real Google review; only these verified entries get a name
// plate and a snippet. No invented names, ever.

export const REVIEW_COUNT = 335;
export const RATING = 4.5;

export type Regular = {
  name: string;
  stars: number;
  snippet: string;
  // position of the plate on the wall stage, percentages
  x: number;
  y: number;
  // fraction of the wall fill at which this plate burns in
  at: number;
};

export const REGULARS: Regular[] = [
  {
    name: "Nicole",
    stars: 5,
    snippet:
      "The best dive bar. 60s and 70s decor, good selection of spirits and beer, and the food is good. Pool table and large TVs.",
    x: 14,
    y: 24,
    at: 0.22,
  },
  {
    name: "James",
    stars: 4,
    snippet:
      "A gathering spot where sports fans come together to cheer for their teams on multiple screens. The main event of the week? Thursday ribs.",
    x: 70,
    y: 18,
    at: 0.42,
  },
  {
    name: "SC",
    stars: 5,
    snippet:
      "First time here. Sat in the bar booths and had the eggs benedict for Sunday brunch. Wonderful, and service from the bar was great as well.",
    x: 22,
    y: 72,
    at: 0.62,
  },
  {
    name: "Cassandra",
    stars: 5,
    snippet:
      "The bartenders are just all such lovely human beings who know how to do their jobs.",
    x: 66,
    y: 66,
    at: 0.82,
  },
];
