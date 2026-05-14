/**
 * @param {string} serviceName
 * @returns {string}
 */
module.exports = function serviceTemplate(serviceName) {
  const formattedName =
  serviceName.charAt(0).toUpperCase() + serviceName.slice(1);

  return `export const ${formattedName}Service = {
  
}`;
};