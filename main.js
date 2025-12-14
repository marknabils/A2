// question 1 
// function getDir  () {
//     const x = require("path")
//     console.log(__dirname)
//     console.log(__filename)
// }

// getDir()

// question 2
// function test (){
// const path = require("path")
// console.log(path.basename(__filename))

// }
// test()

// question 3
// function test(){
//     const path = require("path")
//     const x = { dir: "/folder", name: "app", ext: ".js"}
//     console.log(path.format(x))
// }

// test()

// question 4
// function test(){
//     const path = require("path")
// console.log(path.extname(__filename))
// }
// test()

// question 5

//  function test(){
//     const path = require("path")
// console.log(path.parse(__filename))
// }
// test()

// question 6

//  function test(){
//     const path = require("path")
// console.log(path.isAbsolute(__filename))
// }
// test()

// question 7

//  function test(){
//     const path = require("path")
// console.log(path.join("users", "Dell", "oneDrive","Desktop","assignment 2","main.js"))
// }
// test()

// question 8 
//  function test(){
//     const path = require("path")
// console.log(path.resolve("main.js"))
// }
// test()

// question 9
// function test(){
//     const path = require("path")
// console.log(path.join("/folder1", "folder2/file.txt"))
// }
// test()

// question 10
// async function deleteFile() {
//   const filePath = 'test.js';
//   const fs = require('fs').promises;

//   try {
    
//     await fs.access(filePath);

    
//     await fs.unlink(filePath);
//     console.log('File deleted successfully');
//   } catch (err) {
//     if (err.code === 'ENOENT') {
//       console.log('File does not exist');
//     } else {
//       console.error('Error deleting file:', err);
//     }
//   }
// }

// deleteFile();

// question 11
// function createFile(){
//     const fs = require('fs')
//     fs.writeFileSync('myfile.text','Help!','utf-8')
// }

// createFile()

// question 12
// function createEvent (){
//     const eventEmitter = require('events');
//     const x = new eventEmitter();
//     x.on('sayhello', () => {console.log('hello');});
//     x.emit('sayhello');
// }
// createEvent()

// question 13
// function createEvent (userName){
//     const eventEmitter = require('events');
//     const x = new eventEmitter(userName);
//     x.on('Login', () => {console.log(`User logged in: ${userName} `);});
//     x.emit('Login');
// }
// createEvent(mark)

// question 14
// const fs = require('fs');
// const path = require('path');


// try {
  
//   const data = fs.readFileSync('myfile.text', 'utf8');
//   console.log('File content:', data);
// } catch (err) {
//   console.error('Error reading file:', err);
// }

// question 15
// const fs = require('fs');

// const filePath = "./async.txt";
// const content = "Async save";

// fs.writeFile(filePath, content, 'utf8', (err) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   console.log("File written successfully");
// });
// question 16
// const fs = require('fs');

// const path = "./myfile.text";

// const exists = fs.existsSync(path);

// console.log(exists);

// question 17
// const os = require('os');

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

// console.log(getSystemInfo());

