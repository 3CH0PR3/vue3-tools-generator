const vscode = require('vscode');

/**
 * @param {string} placeHolder
 * @returns {Promise<string | undefined>}
 */
module.exports = async function ask(placeHolder) {
  return await vscode.window.showInputBox({ placeHolder  });
};