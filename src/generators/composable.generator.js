const path = require('path');

const composableTemplate = require('../templates/composable.template');
const { writeFile } = require('../utils/files');

/**
 * @param {string} basePath
 * @param {string} composableName
 */
module.exports = function generateComposable(basePath, composableName) {
  const formattedName =
  composableName.charAt(0).toUpperCase() + composableName.slice(1);

  writeFile(
    path.join(basePath, `use${formattedName}.js`),
    composableTemplate(composableName)
  );
};