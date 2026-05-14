const vscode = require('vscode');

const ask = require('../utils/ask');
const generateFeature = require('../generators/feature.generator');

/**
 * @param {import('vscode').ExtensionContext} context
 */
module.exports = function registerFeatureCommand(context) {
  const command = vscode.commands.registerCommand('vue3gen.generateFeature',
    async (uri) => {
      const featureName = await ask('Nombre del feature');
      if (!featureName) return;

      generateFeature(uri.fsPath, featureName);

      vscode.window.showInformationMessage(`Feature ${featureName} generado`);
    }
  );

  context.subscriptions.push(command);
};