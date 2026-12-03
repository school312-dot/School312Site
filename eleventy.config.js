const markdownIt = require("markdown-it");

module.exports = function (eleventyConfig) {
  const md = markdownIt({ html: false, linkify: true, breaks: false });

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/uploads": "uploads" });
  eleventyConfig.addPassthroughCopy({ "src/admin": "admin" });

  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  // Markdown text from the admin (texts.json, FAQ answers)
  eleventyConfig.addFilter("md", (s) => md.render(String(s || "")));

  const MONTHS = ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"];
  const toDate = (d) => (d instanceof Date ? d : new Date(d));
  eleventyConfig.addFilter("uaDate", (d) => {
    if (!d) return "";
    const x = toDate(d);
    if (isNaN(x)) return String(d);
    return `${x.getUTCDate()} ${MONTHS[x.getUTCMonth()]} ${x.getUTCFullYear()}`;
  });
  eleventyConfig.addFilter("isoDate", (d) => { const x = toDate(d); return isNaN(x) ? "" : x.toISOString().slice(0, 10); });

  // News sorted newest first
  eleventyConfig.addCollection("news", (api) =>
    api.getFilteredByGlob("src/novyny/*.md").sort((a, b) => b.date - a.date)
  );
  eleventyConfig.addFilter("byCategory", (list, cat, not) =>
    (list || []).filter((p) => (not ? p.data.category !== cat : p.data.category === cat))
  );
  eleventyConfig.addFilter("take", (list, n) => (list || []).slice(0, n));
  eleventyConfig.addFilter("chipClass", (c) => (c === "Оголошення" ? "sun" : c === "Вступ" ? "sky" : ""));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md", "html"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};
