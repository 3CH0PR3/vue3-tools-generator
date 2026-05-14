const vscode = require('vscode');

const ask = require('../utils/ask');
const generateComponent = require('../generators/component.generator');

/**
 * @param {import('vscode').ExtensionContext} context
 */
module.exports = function registerComponentCommand(context) {
  const command = vscode.commands.registerCommand('vue3gen.generateComponent',
    async (uri) => {
      const componentName = await ask('Nombre del componente');
      if (!componentName) return;

      generateComponent(uri.fsPath, componentName);

      vscode.window.showInformationMessage(`Component ${componentName} generado`);
    }
  );

  context.subscriptions.push(command);
};