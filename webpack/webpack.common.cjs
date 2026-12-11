// Общая часть конфигурации webpack: вход, TypeScript, алиасы, ассеты, HTML.
// Webpack — единственный сборщик проекта (dev-сервер и продакшен-сборка).
const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

const root = path.resolve(__dirname, '..');
// MOCK=1 — демо без бэкенда (MSW в браузере), PUBLIC_PATH — подпапка (GitHub Pages).
const base = process.env.PUBLIC_PATH || '/';
const mock = process.env.MOCK || '';

module.exports = {
  entry: path.join(root, 'src/main.tsx'),
  output: {
    path: path.join(root, 'dist'),
    publicPath: base,
    clean: true,
  },
  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
    alias: { '@': path.join(root, 'src') },
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'ts-loader',
          // Типы проверяет отдельный `npm run typecheck` (tsc), сборка только транспилирует.
          options: { transpileOnly: true, compilerOptions: { noEmit: false } },
        },
      },
      // SVG до 4 КБ встраиваются как data URL, крупнее — отдельным файлом.
      { test: /\.svg$/, type: 'asset', parser: { dataUrlCondition: { maxSize: 4 * 1024 } } },
      { test: /\.(png|jpe?g|webp|woff2?)$/, type: 'asset/resource' },
    ],
  },
  plugins: [
    // Подставляем значения переменных окружения в код при сборке (см. src/shared/config/env.ts).
    new webpack.DefinePlugin({
      'process.env.MOCK': JSON.stringify(mock),
      'process.env.PUBLIC_PATH': JSON.stringify(base),
    }),
    new HtmlWebpackPlugin({
      template: path.join(__dirname, 'index.html'),
      favicon: path.join(root, 'public/favicon.svg'),
    }),
    // mockServiceWorker.js нужен демо-режиму (MSW в браузере).
    ...(mock
      ? [new CopyPlugin({ patterns: [{ from: path.join(root, 'public/mockServiceWorker.js') }] })]
      : []),
  ],
};
