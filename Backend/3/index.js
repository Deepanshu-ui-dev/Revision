const lodash = require("lodash");

const names = ["alice", "Bob", "Charlie", "David", "Eve"];

const capitalize= lodash.map(names,lodash.capitalize);

console.log(capitalize);