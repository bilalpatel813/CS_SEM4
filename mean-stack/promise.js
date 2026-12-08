// function PrintMe(){
//     console.log("print me")
// }
// function text(){
//     console.log("test")
// }
// setTimeout(PrintMe,2000)
// text()

function home(){console.log("home page")}
function landing(){console.log("landing page")}

function main(){
    console.log("main")
    setTimeout(home,2000)
    landing()
}
main()

const readline = require('node:readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('What is your name? ', (name) => {
  console.log(`Hello, ${name}!`);
  rl.close();
});

