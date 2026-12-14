import { assertEquals } from "@std/assert";
import { balanceColumns } from "./columns.ts";

const page = (src: string, h: number) => ({ alt: src, h, src, w: 1000 });

Deno.test("the first page leads the centre column, the rest fill the shortest", () => {
  const columns = balanceColumns([
    page("home", 4000),
    page("flights", 2000),
    page("parking", 2000),
    page("help", 1000),
    page("about", 1000),
  ], 3);

  assertEquals(columns.map((column) => column.map((screen) => screen.src)), [
    ["flights", "help"],
    ["home"],
    ["parking", "about"],
  ]);
});

Deno.test("with four columns the first page leads the second, which drifts up", () => {
  const columns = balanceColumns(
    [page("home", 4000), page("flights", 2000)],
    4,
  );

  assertEquals(columns[1][0].src, "home");
});

Deno.test("no pages leaves every column empty", () => {
  assertEquals(balanceColumns([], 3), [[], [], []]);
});

Deno.test("a short set of pages repeats until every column reaches the length", () => {
  const columns = balanceColumns(
    [page("home", 2000), page("about", 1000)],
    4,
    5,
  );

  const lengths = columns.map((column) =>
    column.reduce((sum, screen) => sum + screen.h / screen.w, 0)
  );

  assertEquals(lengths.every((length) => length >= 5), true);
  assertEquals(columns[1][0].src, "home");
});

Deno.test("pages already longer than the length are not repeated", () => {
  const columns = balanceColumns([page("home", 6000)], 1, 5);

  assertEquals(columns, [[page("home", 6000)]]);
});
