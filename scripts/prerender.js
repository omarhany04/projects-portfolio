/**
 * Runs after `react-scripts build`.
 *
 * The site is a client-rendered React app, so the built index.html is an empty
 * <div id="root">. Google can run the JavaScript, but later and less reliably,
 * and most other crawlers and link previews never do. This renders the app once
 * and writes the result into build/index.html, along with structured data.
 *
 * In the browser, src/index.js still mounts with createRoot, which replaces this
 * markup, so nothing here has to match the client render exactly.
 */
process.env.NODE_ENV = "production";
process.env.BABEL_ENV = "production";

const fs = require("fs");
const Module = require("module");
const path = require("path");
const babel = require("@babel/core");

const root = path.resolve(__dirname, "..");
const srcDir = path.join(root, "src") + path.sep;
const indexFile = path.join(path.resolve(root, process.env.BUILD_PATH || "build"), "index.html");
const SITE_URL = "https://omarhany.dev/";

// Let Node require the app's JSX / ES module source files.
const loadPlainJs = Module._extensions[".js"];
const loadSource = (module, filename) => {
  if (!filename.startsWith(srcDir)) {
    loadPlainJs(module, filename);
    return;
  }
  const { code } = babel.transformFileSync(filename, {
    babelrc: false,
    configFile: false,
    presets: [
      [require.resolve("@babel/preset-env"), { targets: { node: "current" }, modules: "commonjs" }],
      [require.resolve("@babel/preset-react"), { runtime: "automatic" }]
    ]
  });
  module._compile(code, filename);
};
Module._extensions[".js"] = loadSource;
Module._extensions[".jsx"] = loadSource;

const structuredData = ({ owner }) => {
  const personId = `${SITE_URL}#person`;
  const siteId = `${SITE_URL}#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": siteId,
        url: SITE_URL,
        name: owner.name,
        alternateName: "omarhany.dev",
        inLanguage: "en",
        publisher: { "@id": personId }
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}#page`,
        url: SITE_URL,
        name: `${owner.name} | ${owner.role} Portfolio`,
        isPartOf: { "@id": siteId },
        mainEntity: {
          "@type": "Person",
          "@id": personId,
          name: owner.name,
          alternateName: "omarhany04",
          jobTitle: owner.role,
          description: owner.summary,
          disambiguatingDescription: owner.summary,
          address: { "@type": "PostalAddress", addressLocality: owner.city, addressCountry: owner.country },
          affiliation: { "@type": "CollegeOrUniversity", name: owner.university },
          url: SITE_URL,
          image: `${SITE_URL}avatar.jpg`,
          sameAs: [owner.linkedin, owner.github]
        }
      }
    ]
  };
};

const replaceOnce = (html, search, replacement) => {
  if (html.split(search).length !== 2) {
    throw new Error(`expected exactly one ${search} in ${indexFile}`);
  }
  return html.replace(search, () => replacement);
};

const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const App = require("../src/App").default;
const data = require("../src/data/projectsData");

// Icon drawings are most of the page's weight and carry no text, so only the empty,
// correctly sized <svg> tags are kept. The browser draws them when the app mounts.
const markup = renderToStaticMarkup(React.createElement(App)).replace(/(<svg\b[^>]*>).*?<\/svg>/gs, "$1</svg>");
const missing = [...data.projects, ...data.productionProjects].filter(
  (project) => !markup.includes(renderToStaticMarkup(project.title))
);
if (missing.length) {
  throw new Error(`prerendered page is missing: ${missing.map((project) => project.title).join(", ")}`);
}

// "<" is escaped so no value can close the script tag early.
const jsonLd = JSON.stringify(structuredData(data)).replace(/</g, "\\u003c");

let html = fs.readFileSync(indexFile, "utf8");
html = replaceOnce(html, '<div id="root"></div>', `<div id="root">${markup}</div>`);
html = replaceOnce(html, "</head>", `<script type="application/ld+json">${jsonLd}</script></head>`);
fs.writeFileSync(indexFile, html);

console.log(`Prerendered ${path.relative(root, indexFile)} (${Math.round(html.length / 1024)} kB of HTML)`);
