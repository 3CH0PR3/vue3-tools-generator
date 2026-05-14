const vscode = require('vscode');

const ask = require('../utils/ask');
const generateRoute = require('../generators/router.generator');

/**
 * @param {import('vscode').ExtensionContext} context
 */
module.exports = function registerRouterCommand(context) {
  const command = vscode.commands.registerCommand('vue3gen.generateRoute',
    async (uri) => {
      const routeName = await ask('Nombre del router');
      if (!routeName) return;

      generateRoute(uri.fsPath, routeName);

      vscode.window.showInformationMessage(`Router ${routeName} generado`);
    }
  );

  context.subscriptions.push(command);
};