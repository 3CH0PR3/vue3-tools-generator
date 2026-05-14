const fs = require('fs');
const vscode = require('vscode');

/**
 * @param {string} folderPath
 * @returns {boolean}
 */
function createFolder(folderPath) {

  if (fs.existsSync(folderPath)) {
    vscode.window.showErrorMessage('La carpeta ya existe');
    return false;
  }

  fs.mkdirSync(folderPath, { recursive: true });
  return true;
}

/**
 * @param {string} filePath
 * @param {string} content
 */
function writeFile(filePath, content = '') {
  fs.writeFileSync(filePath, content);
}

module.exports = {
  createFolder,
  writeFile
};