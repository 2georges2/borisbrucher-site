import { HtmlBasePlugin } from "@11ty/eleventy";

export default function(eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.addPassthroughCopy("assets");

  return {
    pathPrefix: "/borisbrucher-site/",
    dir: {
      input: ".",
      includes: "_includes",
      output: "_site"
    }
  };
}
