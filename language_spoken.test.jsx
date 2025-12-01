import { countryExtractor, countryListLookup } from "./language_spoken";

describe("Testing language_spoken functions", () => {
  
  it("converts array of country data objects to array of countries", () => {
    const inputObject = [
      { name: "Argentina", capital: "Buenos Aires" },
      { name: "Belize", capital: "Belmopan" },
      { name: "Bolivia", capital: "Sucre" }
    ];

    const actualValue = countryExtractor(inputObject);

    expect(actualValue[0]).toEqual("Argentina");
    expect(actualValue).toContain("Belize");
    expect(actualValue[2] === "Bolivia").toBe(true);
    expect(actualValue[3]).toBeUndefined();
  });

  it("fetches list of countries that speak a language", async () => {
    const result = await countryListLookup("spanish");

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
    expect(result).toContain("Argentina");
  });

});
