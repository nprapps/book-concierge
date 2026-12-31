var test = require("node:test");
var assert = require("node:assert/strict");
var bookService = require("../src/js/bookService");

test("list sorting ignores leading punctuation and articles", async function(t) {
  var titles = [
    "Zulu", "“the signal”", "(Second) Chances", "The (River)",
    "An Echo", "A Bear", "12 Lives"
  ];
  var books = titles.map((title, i) => ({ title, shuffle: (i + 1) / 10 }));
  t.mock.method(globalThis, "fetch", async url => ({
    status: 200,
    json: async () => url === "./2022.json" ? books : {}
  }));

  var list = await bookService.getYear(2022, "list");
  assert.deepEqual(list.map(book => book.title), [
    "12 Lives", "A Bear", "An Echo", "The (River)",
    "(Second) Chances", "“the signal”", "Zulu"
  ]);

  var covers = await bookService.getYear(2022, "covers");
  assert.deepEqual(covers.map(book => book.title), titles);
});
