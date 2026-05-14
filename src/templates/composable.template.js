/**
 * @param {string} composableName
 * @returns {string}
 */
module.exports = function composableTemplate(composableName) {
  const formattedName =
  composableName.charAt(0).toUpperCase() + composableName.slice(1);

  return `export function use${formattedName}() {

  return {

  };
}
`;
};