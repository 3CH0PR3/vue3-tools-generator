const fs = require('fs');
const path = require('path');

const { createFolder } = require('../utils/files');

module.exports = function generateFeature(basePath, featureName) {
  const featurePath = path.join(basePath, featureName);
  if (!createFolder(featurePath)) return;

  const folders = [
    'components',
    'composables',
    'router',
    'services',
    'stores',
    'views',
  ];

  for (const folder of folders) {
    fs.mkdirSync(path.join(featurePath, folder), { recursive: true });
  }

  return featurePath;
};