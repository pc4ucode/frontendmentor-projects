module.exports = {
  optimization: {
    runtimeChunk: false,
  },
  output: {
    filename: "[name].js",
    chunkFilename: "[name].js",
    library: { type: "system" },
    uniqueName: "pc4ucode-mfe-shell-angular",
    publicPath: "http://localhost:4200/",
  },
  devServer: {
    headers: { "Access-Control-Allow-Origin": "*" },
    historyApiFallback: true,
  },
};
