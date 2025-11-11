const path = require("path");

const CopyPlugin = require("copy-webpack-plugin");

const OUTPUT_PATH =
  (process.env.OUTPUT_PATH && path.resolve(process.env.OUTPUT_PATH)) ||
  path.join(__dirname, "dist/build");
const NODE_ENV = process.env.NODE_ENV || "production";
const ASSET_PATH = process.env.ASSET_PATH || "/";

const DEV_TOOL = NODE_ENV == "production" ? "source-map" : "inline-source-map";

module.exports = {
  mode: NODE_ENV,
  devtool: DEV_TOOL,
  entry: "./src/index.js",
  output: {
    filename: "mna-driller-plugin.js",
    path: OUTPUT_PATH,
    publicPath: ASSET_PATH,
    libraryTarget: "umd",
    library: "mna-driller-plugin",
  },
  devServer: {
    port: 3001,
    host: "localhost",
    static: OUTPUT_PATH,
    historyApiFallback: true,
    hot: true,
    allowedHosts: ["all"],
    devMiddleware: {
      writeToDisk: true,
    },
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "*",
      "Access-Control-Allow-Headers": "*",
      "Access-Control-Allow-Credentials": true,
    },
    client: {
      logging: "verbose",
      overlay: false,
    },
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        use: "babel-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.(sa|sc|c)ss$/,
        use: [
          "style-loader",
          "css-loader",
          {
            loader: "postcss-loader",
            options: {
              postcssOptions: {
                plugins: {
                  "postcss-prefix-selector": {
                    prefix: ".mna-driller-plugin",
                    exclude: [":root", "[dir=rtl]"],
                    transform(
                      prefix,
                      selector,
                      prefixedSelector,
                      filePath,
                      rule
                    ) {
                      if (selector.match(/^(html|body)/)) {
                        return selector.replace(/^([^\s]*)/, `$1 ${prefix}`);
                      }

                      if (filePath.match(/node_modules/)) {
                        return selector; // Do not prefix styles imported from node_modules
                      }

                      const annotation = rule.prev();
                      if (
                        annotation &&
                        annotation.type === "comment" &&
                        annotation.text.trim() === "no-prefix"
                      ) {
                        return selector; // Do not prefix style rules that are preceded by: /* no-prefix */
                      }

                      return prefixedSelector;
                    },
                  },
                },
              },
            },
          },
          "sass-loader",
        ],
      },
      {
        test: /\.(png|jpg|gif)$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "assets/icons/[name].[ext]",
              outputPath: ASSET_PATH,
            },
          },
        ],
      },
      {
        test: /\.(ttf|otf|eot|svg)(\?v=[0-9]\.[0-9]\.[0-9])?|(jpg|gif)$/,
        use: [
          {
            loader: "file-loader",
            options: {
              name: "[name].[ext]",
            },
          },
        ],
      },
    ],
  },
  externals: {
    react: "react",
    "react-dom": "react-dom",
    redux: "redux",
    "react-redux": "react-redux",
    "@penta-b/ma-lib": "@penta-b/ma-lib",
    "@penta-b/chakra-ui": {
      root: "PentaChakraUI",
      commonjs2: "@penta-b/chakra-ui",
      commonjs: "@penta-b/chakra-ui",
      amd: "@penta-b/chakra-ui",
    },
  },
  plugins: [
    process.env.NODE_ENV !== "production" &&
    new CopyPlugin({
      patterns: [
        {
          from: "test-data",
          to: "test-data",
        },
      ],
    }),
  ].filter(Boolean),
};
