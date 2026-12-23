import { HtmlBasePlugin } from "@11ty/eleventy";

export default function(eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("assets");

  eleventyConfig.addCollection("works", function(collectionApi) {
    return collectionApi.getFilteredByGlob("works/*.md").sort((a, b) => (a.data.order || 99) - (b.data.order || 99));
  });

  return {
    pathPrefix: "/borisbrucher-site/",
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site"
    }
  };
}
