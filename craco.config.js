module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      const oneOfRule = webpackConfig.module.rules.find((rule) => rule.oneOf).oneOf;

      const svgrRule = oneOfRule.find(
        (r) => r.loader && r.loader.includes('@svgr/webpack')
      );

      if (svgrRule) {
        svgrRule.options = {
          ...svgrRule.options,
          throwIfNamespace: false, // allow namespace attributes
        };
      }

      return webpackConfig;
    },
  },
};
