// let bt = document.createElement("button");
// let h1 = document.createElement("h1");

// bt.innerText = "Click me";
// h1.innerText = "Hellow";
// document.body.appendChild(h1)
// document.body.appendChild(bt)


// bt.addEventListener("Click ", function(){
//   h1.innerText = "wellcome to javascript page"
// });

let bt = document.createElement("button");
let h1 = document.createElement("h1");
bt.innerText = "Click Me";
h1.innerText = "Hello";
document.body.appendChild(h1);
document.body.appendChild(bt);

bt.addEventListener("click", function () {
    h1.innerText = "Welcome to my page";
});
