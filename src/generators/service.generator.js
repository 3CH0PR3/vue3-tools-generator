const path = require('path');

const serviceTemplate = require('../templates/service.template');
const { writeFile } = require('../utils/files');

/**
 * @param {string} basePath
 * @param {string} serviceName
 */
module.exports = function generateService(basePath, serviceName) {
  const formattedName =
  serviceName.charAt(0).toUpperCase() + serviceName.slice(1);

  writeFile(
    path.join(basePath, `${formattedName}.service.js`),
    serviceTemplate(serviceName)
  );
};