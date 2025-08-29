// ---------- настройки для webpack в режиме 'development': ----------
module.exports = {
  mode: 'development',
  devtool: 'inline-source-map',

  devServer: {
    historyApiFallback: true,
    open: true,
    compress: true,
    port: 9000,
  },
};
