module.exports = async function (eleventyConfig) {
  const { DateTime } = await import("luxon");
  const { EleventyHtmlBasePlugin } = await import("@11ty/eleventy");
  const eleventyNavigationPlugin = await import("@11ty/eleventy-navigation");
  
  // Copy static files
  eleventyConfig.addPassthroughCopy({
    "./src/assets": "./assets"
  });
  eleventyConfig.addPassthroughCopy("./src/robots.txt");
  eleventyConfig.addPassthroughCopy("./src/favicon.ico");
  eleventyConfig.addPassthroughCopy("./CNAME");

  // Plugins
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  eleventyConfig.addPlugin(eleventyNavigationPlugin.default);

  // Filters
  eleventyConfig.addFilter("readableDate", (dateObj, format, zone) => {
    return DateTime.fromJSDate(dateObj, { zone: zone || "utc" }).toFormat(
      format || "dd LLLL yyyy"
    );
  });

  eleventyConfig.addFilter('htmlDateString', (dateObj) => {
    return DateTime.fromJSDate(dateObj, {zone: 'utc'}).toFormat('yyyy-LL-dd');
  });

  // Get the first `n` elements of a collection.
  eleventyConfig.addFilter("head", (array, n) => {
    if(!Array.isArray(array) || array.length === 0) {
      return [];
    }
    if( n < 0 ) {
      return array.slice(n);
    }
    return array.slice(0, n);
  });

  // Return the smallest number argument
  eleventyConfig.addFilter("min", (...numbers) => {
    return Math.min.apply(null, numbers);
  });

  // Return all the tags used in a collection
  eleventyConfig.addFilter("getAllTags", collection => {
    let tagSet = new Set();
    for(let item of collection) {
      (item.data.tags || []).forEach(tag => tagSet.add(tag));
    }
    return Array.from(tagSet);
  });

  eleventyConfig.addFilter("filterTagList", function filterTagList(tags) {
    return (tags || []).filter(tag => ["all", "nav", "post", "posts"].indexOf(tag) === -1);
  });

  // Language filter
  eleventyConfig.addFilter("lang", function(collection, lang) {
    return collection.filter(item => item.data.lang === lang);
  });

  // Collections
  eleventyConfig.addCollection("posts_en", function(collection) {
    return collection.getFilteredByGlob("./src/blog/*.md").filter(item => {
      return item.data.lang === "en";
    });
  });

  eleventyConfig.addCollection("posts_es", function(collection) {
    return collection.getFilteredByGlob("./src/blog/*.md").filter(item => {
      return item.data.lang === "es";
    });
  });

  // Shortcodes
  eleventyConfig.addShortcode("currentBuildDate", () => {
    return (new Date()).toISOString();
  });

  eleventyConfig.addShortcode("buildDate", () => {
    return (new Date()).toISOString().split("T")[0];
  });

  // After build hook: Generate SEO files
  eleventyConfig.addPlugin(async () => {
    eleventyConfig.addNunjucksAsyncShortcode("generateSeoAfterBuild", async () => {
      // This is handled by the npm script instead
      return "";
    });
  });

  // Server options for AI Studio preview environment
  eleventyConfig.setServerOptions({
    port: 3000,
    showAllHosts: true,
    liveReload: false,
  });

  return {
    templateFormats: [
      "md",
      "njk",
      "html",
      "liquid"
    ],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site"
    }
  };
};