// npm - global command, comes with node
// npm --version

// local dependency - use it only in this project
// npm i <package name>

// global dependency - use it in any project
// npm install -g <package name>
// sudo npm install -g <package name>


const _ = require('lodash')

const items = [1,[2,[3,[4]]]]

const newItems = _.flattenDeep(items)

console.log(newItems)