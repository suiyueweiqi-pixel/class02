const timerId1 = setTimeout(() => {
    alert("3秒経過");
}, 3000);

const INTERVAL = 1000;//1秒ごとにmove関数を実行
let x = 0;//金魚の位置
let animating = false; //動いてるかどうか
let timerId2;

//金魚を動かす
function move() {
    const fish = document.getElementById("fish");
    x = x + 5;
    fish.style.left = x + "px";
    if (x > 500) {
        x = 0;
    }
}

//ボタン処理
const sBtn = document.getElementById("sBtn");
sBtn.onclick = () => {
    if(animating === false) {
        timerId2 = setInterval(move, INTERVAL);
        sBtn.textContent = "ストップ";
        animating = true;
    } else {
        clearInterval(timerId2);
        sBtn.textContent = "スタート";
        animating = false;
    }
}