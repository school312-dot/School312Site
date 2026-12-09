// Адреса сторінки новини завжди латиницею і ніколи не буває порожньою,
// навіть якщо в адмінці назва файлу вийшла кирилицею або порожньою.
const MAP = {
  а: "a", б: "b", в: "v", г: "h", ґ: "g", д: "d", е: "e", є: "ie", ж: "zh", з: "z",
  и: "y", і: "i", ї: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh",
  щ: "shch", ь: "", ю: "iu", я: "ia", ы: "y", э: "e", ё: "io", ъ: ""
};

function slugify(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFC")
    .split("")
    .map((ch) => (ch in MAP ? MAP[ch] : ch))
    .join("")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

module.exports = {
  layout: "post.njk",
  eleventyComputed: {
    permalink: (data) => {
      if (!String(data.page.inputPath || "").endsWith(".md")) return data.permalink;
      const stem = String(data.page.inputPath || "").split("/").pop().replace(/\.md$/, "");
      const m = stem.match(/^(\d{4}-\d{2}-\d{2})-?(.*)$/);
      const datePart = m ? m[1] : "";
      let slug = slugify(m ? m[2] : stem);
      // Порожня або «беззмістовна» назва файлу → дата + заголовок
      if (!/[a-z]{2}/.test(slug)) {
        slug = [datePart, slugify(data.title), slug].filter(Boolean).join("-") || "novyna";
      }
      return `/novyny/${slug}/`;
    }
  }
};
