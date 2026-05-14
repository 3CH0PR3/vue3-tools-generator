const registerComponentCommand = require('./commands/component.command');
const registerFeatureCommand = require('./commands/feature.command');
const registerRouterCommand = require('./commands/router.command');
const registerStoreCommand = require('./commands/store.command');
const registerServiceCommand = require('./commands/service.command');
const registerComposableCommand = require('./commands/composable.command');
const registerViewCommand = require('./commands/view.command');

/**
 * @param {import('vscode').ExtensionContext} context
 */
function activate(context) {
  registerComponentCommand(context);
  registerFeatureCommand(context);
  registerRouterCommand(context);
  registerStoreCommand(context);
  registerServiceCommand(context);
  registerComposableCommand(context);
  registerViewCommand(context);
}

function deactivate() {}

module.exports = {
  activate,
  deactivate
};