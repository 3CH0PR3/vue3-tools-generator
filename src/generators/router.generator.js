const path = require('path');

const routeTemplate = require('../templates/routes.template');
const { writeFile } = require('../utils/files');

/**
 * @param {string} basePath
 * @param {string} routeName
 */
module.exports = function generateRoute(basePath, routeName) {
  writeFile(
    path.join(basePath, `${routeName}.routes.js`),
    routeTemplate(routeName)
  )
}