function copyArrayToClipboard() {
let a = document.getElementById("arrayInput").value;

console.log(a + '\n' +"Inserted Values");

let b = a.replace(/\s+/g, '\n');
b = b.replace(/\./g, ',');
console.log (b);

navigator.clipboard.writeText(b)
    .then(() => {
      alert("Array copied to clipboard, each element on a new line.");
    })
    .catch(err => {
      console.error("Failed to copy: ", err);
    });
}

function copyArrayToClipboard2(){
  let output = "";
  let a = +document.getElementById("arrayInput1").value;
  let b = document.getElementById("arrayInput2").value;
  let c = document.getElementById("arrayInput3").value;
  for (let i = 1; i <= a; ++i) {
    for (let j = 0; j <24; ++j) {
    output+=(i.toString().padStart(2, "0")+'.' + b + '.' + c + '\n');
    }
  }
  console.log(output);
  }
