const fs = require('fs');
const path = require('path');

const componentTemplate = require('../templates/component.template');

const {
  createFolder,
  writeFile
} = require('../utils/files');

/**
 * @param {string} basePath
 * @param {string} componentName
 */
module.exports = function generateComponent(basePath, componentName) {
  const componentPath = path.join(basePath, componentName);

  const formattedName =
    componentName.charAt(0).toUpperCase() + componentName.slice(1);

  if (!createFolder(componentPath)) return;

  writeFile(
    path.join(componentPath, `${formattedName}.vue`),
    componentTemplate(formattedName)
  );

  writeFile(path.join(componentPath, 'index.scss'), '');
};