function sumToN() {
  let n = parseInt(document.getElementById("n1").value);
  let s = 0;
  for (let i = 1; i <= n; i++) s += i;
  document.getElementById("out1").innerText = "Yig‘indi = " + s;
}

function reverse10to1() {
  let out = "";
  for (let i = 10; i >= 1; i--) out += i + " ";
  document.getElementById("out2").innerText = out;
}

function multiplesOf5To100() {
  let out = "";
  for (let i = 5; i <= 100; i += 5) out += i + " ";
  document.getElementById("out3").innerText = out;
}

function averageOf5() {
  let nums = [
    parseFloat(document.getElementById("s1").value),
    parseFloat(document.getElementById("s2").value),
    parseFloat(document.getElementById("s3").value),
    parseFloat(document.getElementById("s4").value),
    parseFloat(document.getElementById("s5").value)
  ];
  let sum = nums.reduce((a, b) => a + b, 0);
  let avg = sum / 5;
  document.getElementById("out4").innerText = "O‘rtacha = " + avg;
}


function evenAndDivBy3To50() {
  let out = "";
  for (let i = 1; i <= 50; i++) {
    if (i % 6 === 0) out += i + " ";
  }
  document.getElementById("out5").innerText = out;
}
