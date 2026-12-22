// What scripts/build-dist.cjs publishes for MetaScrub.
module.exports = {
  include: ['index.html', 'css', 'js'],
  exclude: [],
  copyAsIs: [],
  // js/app.js is loaded with <script type="module">: every file is an ES module.
  jsModules: true,
};
