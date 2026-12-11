const fs = require('fs-extra');
const path = require('path');

function getConfigurationByFile (file) {
  const pathToConfigFile = path.resolve(`./cypress.${file}.json`);
  return fs.readJson(pathToConfigFile).then(config => config)
}
module.exports = (on, config) => {
  // accept a configFile value or use stage by default
  const file = config.env.configFile || 'stage';
   return getConfigurationByFile(file)
}
