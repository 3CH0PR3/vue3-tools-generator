const vscode = require('vscode');

const ask = require('../utils/ask');
const generateComposable = require('../generators/composable.generator');

/**
 * @param {import('vscode').ExtensionContext} context
 */
module.exports = function registerComposableCommand(context) {

  const command = vscode.commands.registerCommand('vue3gen.generateComposable',
    async (uri) => {
      const composableName = await ask('Nombre del composable');
      if (!composableName) return;
      generateComposable(uri.fsPath, composableName);

      vscode.window.showInformationMessage(`Composable ${composableName} generado`);
    }
  );

  context.subscriptions.push(command);
};