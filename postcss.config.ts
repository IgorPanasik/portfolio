import cssnano from "cssnano";
import postcssMergeRules from "postcss-merge-rules";
import postcssPresetEnv from "postcss-preset-env";

const isDev = process.env.NODE_ENV === "development";

export default {
  plugins: [
    postcssPresetEnv({
      stage: 3,
      features: {
        "nesting-rules": true,
      },
      browsers: "last 2 versions",
    }),
    ...(isDev ? [] : [cssnano(), postcssMergeRules()]),
  ],
};
