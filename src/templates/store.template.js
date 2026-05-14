/**
 * @param {string} storeName
 * @returns {string}
 */
module.exports = function storeTemplate(storeName) {
  const formattedName =
  storeName.charAt(0).toUpperCase() + storeName.slice(1);

  return `
import { defineStore } from 'pinia';

export const use${formattedName}Store = defineStore('${storeName}', () => {

  return {

  };
});
`;
};