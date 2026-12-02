export default function configureEleventy($config) {
  $config.ignores.add("site/docs/sections/**");
  $config.addWatchTarget("site/docs/sections/");
  $config.addPassthroughCopy("site/site.css");
  $config.addPassthroughCopy("site/candy-v0.3.0.css");
  $config.addPassthroughCopy("site/*.png");
  $config.addPassthroughCopy("site/fonts");
  $config.addPassthroughCopy("site/_headers");
  $config.addPassthroughCopy("site/_redirects");
  $config.setServerOptions({ watch: ["_site/candy.css"] });
  return {
    dir: {
      input: "site",
    },
  };
}
