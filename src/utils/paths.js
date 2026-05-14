const path = require('path');

/**
 * @param {string} basePath
 * @param {string} fileName
 * @returns {string}
 */
function joinPath(basePath, fileName) {
  return path.join(basePath, fileName);
}

module.exports = {
  joinPath
};
