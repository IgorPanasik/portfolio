import webpack from "webpack";
import { buildDevServer } from "./buildDevServer";
import { buildLoaders } from "./buildLoaders";
import { buildPlugins } from "./buildPlugins";
import { buildResolvers } from "./buildResolvers";
import { IBuildOptions } from "./types/types";

export const buildWebpack = (options: IBuildOptions): webpack.Configuration => {
  const { mode, paths } = options;

  const isDev = mode === "development";
  const isProd = mode === "production";
  return {
    mode: mode ?? "development",
    entry: paths.entry,
    output: {
      path: paths.output,
      filename: isDev ? "[name].js" : "[name].[contenthash:8].js",
      chunkFilename: isDev ? "[name].js" : "[name].[contenthash:8].js",
      clean: true,
    },
    cache: {
      type: "filesystem",
      buildDependencies: { config: [__filename] },
    },
    ...(isProd && {
      optimization: {
        runtimeChunk: "single",
        splitChunks: {
          chunks: "all",
        },
      },
    }),
    plugins: buildPlugins(options),

    module: {
      rules: buildLoaders(options),
    },
    resolve: buildResolvers(),
    devtool: isDev ? "eval-cheap-module-source-map" : false,
    devServer: isDev ? buildDevServer(options) : undefined,
  };
};
