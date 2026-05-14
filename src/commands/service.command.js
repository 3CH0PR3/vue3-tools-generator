const vscode = require('vscode');

const ask = require('../utils/ask');
const generateService = require('../generators/service.generator');

/**
 * @param {import('vscode').ExtensionContext} context
 */
module.exports = function registerServiceCommand(context) {

  const command = vscode.commands.registerCommand('vue3gen.generateService',
    async (uri) => {
      const serviceName = await ask('Nombre del service');
      if (!serviceName) return;
      generateService(uri.fsPath, serviceName);

      vscode.window.showInformationMessage(`Service ${serviceName} generado`);
    }
  );

  context.subscriptions.push(command);
};