const fs= require("fs");
const path = require("path");

const datafolder= path.join(__dirname,"data");

if(!fs.existsSync(datafolder)){
    fs.mkdirSync(datafolder);
    console.log("data folder created");
} else {
    console.log("data folder already exists");
}

const filepath= path.join(datafolder,"example.txt");

console.log(`File created: ${filepath}`);

fs.writeFileSync(filepath,"This is an example text file created using Node.js");

console.log("File written successfully");

const readfile= fs.readFileSync(filepath,"utf-8");

console.log("File content:");
console.log(readfile);

fs.appendFileSync(filepath,"\nThis is an appended text to the file.");

console.log("File appended successfully");