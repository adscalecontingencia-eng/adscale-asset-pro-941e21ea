import { describe, it, expect } from "vitest";
import { csvCell } from "@/lib/csv";

describe("csvCell", () => {
  it("neutralizes values that start with a formula character", () => {
    expect(csvCell("=HYPERLINK(1)")).toBe("'=HYPERLINK(1)");
    expect(csvCell("+1")).toBe("'+1");
    expect(csvCell("-1")).toBe("'-1");
    expect(csvCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(csvCell('=A1,"x"')).toBe(`"'=A1,""x"""`);
  });

  it("keeps ordinary values unchanged", () => {
    expect(csvCell("google")).toBe("google");
    expect(csvCell("/blog?utm=a-b")).toBe("/blog?utm=a-b");
    expect(csvCell(null)).toBe("");
    expect(csvCell("a,b")).toBe('"a,b"');
  });
});
