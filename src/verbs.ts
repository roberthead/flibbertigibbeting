export const VERBS = [
  'Bamboozling',
  'Cogitating',
  'Concocting',
  'Dillydallying',
  'Finagling',
  'Flibbertigibbeting',
  'Gallivanting',
  'Hobnobbing',
  'Lollygagging',
  'Marinating',
  'Moseying',
  'Mulling',
  'Mustering',
  'Noodling',
  'Percolating',
  'Pondering',
  'Puttering',
  'Ruminating',
  'Shenaniganing',
  'Simmering',
  'Tinkering',
  'Whittling',
  'Wrangling',
] as const;

export function randomVerb(): string {
  return VERBS[Math.floor(Math.random() * VERBS.length)];
}
