'use strict';
const fs = require('node:fs');
const path = require('node:path');

// Each published guide beyond the original catalog adds one static route.
const directory = path.join(__dirname, 'guide-batches');
const routes = fs.readdirSync(directory).filter(file => file.endsWith('.json'))
  .flatMap(file => JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8')));
if (new Set(routes).size !== routes.length) throw Error('Duplicate guide in release batches');
module.exports = {
  routes,
  documents: 244 + routes.length,
  published: 243 + routes.length,
  staticBase: 276 + routes.length,
};
