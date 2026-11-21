export type Placement = "local" | "lifted" | "context" | "url" | "server";

export const answers: Record<string, Placement> = {
  dropdownOpen: "local",
  searchTextAndList: "lifted",
  currentUser: "context",
  pageAndSort: "url",
  productsFromApi: "server",
  formDraft: "local",
  colorTheme: "context",
};
