const path = require('path');

const viewTemplate = require('../templates/view.template');
const { writeFile } = require('../utils/files');

/**
 * @param {string} basePath
 * @param {string} viewName
 */
module.exports = function generateView(basePath, viewName) {
  const formattedName =
  viewName.charAt(0).toUpperCase() + viewName.slice(1);

  writeFile(
    path.join(basePath, `${formattedName}.vue`),
    viewTemplate(viewName)
  );
};