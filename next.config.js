/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: false,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  basePath: '',
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
}
