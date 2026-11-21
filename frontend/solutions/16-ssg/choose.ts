export type RenderMode = "SSG" | "ISR" | "SSR" | "CSR";

export type PageRequirements = {
  seo: boolean;
  personalized: boolean;
  updatesPerDay: number;
};

export function chooseRenderMode(page: PageRequirements): RenderMode {
  if (page.personalized) return page.seo ? "SSR" : "CSR";
  if (page.updatesPerDay === 0) return "SSG";
  if (page.updatesPerDay >= 1440) return "SSR";
  return "ISR";
}
