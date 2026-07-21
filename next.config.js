/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer, webpack }) => {
    if (!isServer) {
      // connectkit-next-siwe ships a single barrel that pulls server-only
      // deps (iron-session -> @peculiar/webcrypto -> node:crypto) into the
      // client bundle. Rewrite the `node:` scheme imports to their bare
      // specifier, then stub those builtins to false on the client. The
      // server code paths are only ever exercised in the /api/siwe routes.
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/^node:/, (resource) => {
          resource.request = resource.request.replace(/^node:/, '');
        })
      );
      config.resolve.fallback = {
        ...config.resolve.fallback,
        crypto: false,
        stream: false,
        process: false,
        buffer: false,
        util: false,
      };
    }
    // Optional deps pulled transitively by wallet connectors but not used on
    // the web build:
    //  - @react-native-async-storage/async-storage via @metamask/sdk
    //  - @x402/* payment SDKs via @base-org/account -> @coinbase/cdp-sdk
    //  - pino-pretty via pino (logger) used by WalletConnect
    config.plugins.push(
      new webpack.IgnorePlugin({
        resourceRegExp:
          /^(@react-native-async-storage\/async-storage|@x402\/.*|pino-pretty)$/,
      })
    );
    return config;
  },
};

module.exports = nextConfig;
