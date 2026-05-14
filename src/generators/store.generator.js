const path = require('path');

const storeTemplate = require('../templates/store.template');
const { writeFile } = require('../utils/files');

/**
 * @param {string} basePath
 * @param {string} storeName
 */
module.exports = function generateStore(basePath, storeName) {
  const formattedName =
  storeName.charAt(0).toUpperCase() + storeName.slice(1);

  writeFile(
    path.join(basePath, `${formattedName}.store.js`),
    storeTemplate(storeName)
  );
};