// 数量増減
const quantityInput = document.querySelector(".quantity-input");
const plusBtn = document.querySelector(".quantity-plus");
const minusBtn = document.querySelector(".quantity-minus");

plusBtn.addEventListener("click", () => {
    let quantity = Number(quantityInput.value);
    quantity++;
    if (quantity > 99) {
        quantity = 99;
    }
    quantityInput.value = quantity;

});

minusBtn.addEventListener("click", () => {
    let quantity = Number(quantityInput.value);
    quantity--;
    if (quantity < 1) {
        quantity = 1;
    }
    quantityInput.value = quantity;

});

// 数量入力時の制限
quantityInput.addEventListener("input", () => {
    let quantity = Number(quantityInput.value);
    if (quantity > 99) {
        quantityInput.value = 99;
    }
    else if (quantity < 1 && quantityInput.value !== "") {
        quantityInput.value = 1;
    }

});


// 抽選
let drawnNumbers = [];
const raffleBtn = document.querySelector(".raffle-btn");
const resultNumber = document.querySelector(".result-number");
const resultTitle = document.querySelector(".right-context h4");

// 抽選をクリック
raffleBtn.addEventListener("click", () => {
    const quantity = Number(quantityInput.value);
    if (
        quantityInput.value.trim() === "" ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 99
    ) {
        alert("1～99の整数を入力してください。");
        return;
    }

    // まだ当たっていない番号
    const availableNumbers = [];
    for (let i = 1; i <= quantity; i++) {
        if (!drawnNumbers.includes(i)) {
            availableNumbers.push(i);
        }
    }

    if (availableNumbers.length === 0) {
        alert("すべての番号が抽選されました！");
        return;
    }

    const randomIndex = Math.floor(
        Math.random() * availableNumbers.length
    );
    const finalNumber = availableNumbers[randomIndex];
    raffleBtn.disabled = true;

    // 数字動画
    const animation = setInterval(() => {

        const randomNumber = availableNumbers[
            Math.floor(Math.random() * availableNumbers.length)
        ];

        resultNumber.textContent = randomNumber;

    }, 30);

    // 抽選結果を表示
    setTimeout(() => {
        clearInterval(animation);
        resultNumber.textContent = finalNumber;
        resultTitle.textContent = `${finalNumber}番のプレゼント`;

        drawnNumbers.push(finalNumber);
        raffleBtn.disabled = false;
    }, 1000);

});
