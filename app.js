// let heads = 0;
// let tails = 0;
// let coin = document.querySelector(".coin");
// let tossbtn = document.querySelector("#flip-btn");
// let resetbtn = document.querySelector("#reset-btn");



// tossbtn.addEventListener("click", () =>{
//     let f = Math.floor(Math.random()* 2);
//     coin.style.animation = "none";

//     if(f){
//     coin.style.animation = "spin-heads 3s forwards";
//     heads++;
// } else {
//     coin.style.animation = "spin-tails 3s forwards";
//     tails++;
// }
//     setTimeout(updateCount, 3000);
//     disableButton();
// });


// function updateCount(){
//     document.querySelector("#heads-counts").textContent = `Head: ${heads}`;
//     document.querySelector("#tails-counts").textContent = ` Tails: ${tails}`;
// }
// function disableButton(){
//     tossbtn.disabled = true;
//     setTimeout(function(){
//         tossbtn.disabled = false;
//     }, 3000);
// }
// resetbtn.addEventListener("click", () =>{
//     coin.style.animation = "none";
//     heads = 0;
//     tails = 0;
//     updateCount();
// })





let heads = 0;
let tails = 0;

let coin = document.querySelector(".coin");
let tossbtn = document.querySelector("#flip-btn");
let resetbtn = document.querySelector("#reset-btn");

tossbtn.addEventListener("click", () => {
    let f = Math.floor(Math.random() * 2);
    coin.style.animation = "none";

    if (f) {
        coin.style.animation = "spin-heads 3s forwards";
        heads++;
    } else {
        coin.style.animation = "spin-tails 3s forwards";
        tails++;
    }

    setTimeout(updateCount, 3000);
    disableButton();
});

function updateCount() {
    document.querySelector("#heads-count").textContent = `Head : ${heads}`;
    document.querySelector("#tails-count").textContent = `Tail : ${tails}`;
}

function disableButton() {
    tossbtn.disabled = true;
    setTimeout(() => {
        tossbtn.disabled = false;
    }, 3000);
}

resetbtn.addEventListener("click", () => {
    coin.style.animation = "none";
    heads = 0;
    tails = 0;
    updateCount();
});