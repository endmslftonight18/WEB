const readline = require("readline");
const r1 = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let ans;

r1.question("Сколько гадусов на улице? :", function (temp) {
  r1.question("Есть ли облака ? (да/нет) ", function (clouds) {
    let t = Number(temp);

    if( t < 0 ){
        console.log("На улице холодно");
    } else if (t >= 25) {
        score -= 10
    }
    console.log(score)

    if (score >= 95) {
      console.log("A+");
    } else if (score >= 90) {
      console.log("A");
    } else if (score >= 80) {
      console.log("B");
    } else if (score >= 65) {
      console.log("C");
    } else {
      console.log("YOU FAIL");
    }
    r1.close();
  });
});