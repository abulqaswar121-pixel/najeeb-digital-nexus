import { describe, expect, it } from "vitest";
import { CASE_STUDY_PROJECTS } from "../caseStudyProjects";
import { CLIENT_BRANDS } from "../clientBrands";

describe("Case study assets and destinations", () => {
  it("assigns a different cover to every project", () => {
    const covers = CASE_STUDY_PROJECTS.map((project) => project.image);
    expect(new Set(covers).size).toBe(10);
  });

  it("does not send the Arabic books to an unrelated website while the Drive link is missing", () => {
    const books = CASE_STUDY_PROJECTS.find((project) => project.id === "miftah");
    expect(books).toBeDefined();
    expect(books?.url).toBeUndefined();
  });

  it("links the Selar store and its actual logo in the client bar", () => {
    const store = CLIENT_BRANDS.find((brand) => brand.name === "NDH Store on Selar");
    expect(store?.url).toBe("https://selar.com/m/njbdigitalhub");
    expect(store?.logo.original_filename).toBe("ndh-store-selar.png");
  });
});
