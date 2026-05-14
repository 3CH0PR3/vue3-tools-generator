const vscode = require('vscode');

const ask = require('../utils/ask');
const generateView = require('../generators/view.generator');

/**
 * @param {import('vscode').ExtensionContext} context
 */
module.exports = function registerViewCommand(context) {
  const command = vscode.commands.registerCommand('vue3gen.generateView',
    async (uri) => {
      const viewName = await ask('Nombre del view');
      if (!viewName) return;

      generateView(uri.fsPath, viewName);

      vscode.window.showInformationMessage(`View ${viewName} generado`);
    }
  );

  context.subscriptions.push(command);
};