/** @type {import("@rspack/cli").Configuration} */
module.exports = {
  mode: "production",
  target: ["node"],
  entry: { main: "./src/index.js" },
  optimization: {
    minimize: false,
  },
};
