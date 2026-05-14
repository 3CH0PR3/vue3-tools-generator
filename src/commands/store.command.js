const vscode = require('vscode');

const ask = require('../utils/ask');
const generateStore = require('../generators/store.generator');

/**
 * @param {import('vscode').ExtensionContext} context
 */
module.exports = function registerStoreCommand(context) {

  const command = vscode.commands.registerCommand('vue3gen.generateStore',
    async (uri) => {
      const storeName = await ask('Nombre del store');
      if (!storeName) return;

      generateStore(uri.fsPath, storeName);

      vscode.window.showInformationMessage(`Store ${storeName} generado`);
    }
  );

  context.subscriptions.push(command);
};