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
const raffleBtn = document.querySelector(".raffle-btn");
const resultNumber = document.querySelector(".result-number");
const resultTitle = document.querySelector(".right-context h4");

// 抽選するをクリック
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

    const finalNumber = Math.floor(Math.random() * quantity) + 1;
    raffleBtn.disabled = true;
    const animation = setInterval(() => {
        const randomNumber = Math.floor(Math.random() * quantity) + 1;
        resultNumber.textContent = randomNumber;
    }, 30);

    // 数字動画
    setTimeout(() => {
        clearInterval(animation);
        resultNumber.textContent = finalNumber;
        resultTitle.textContent = `${finalNumber}番のプレゼント`;
        raffleBtn.disabled = false;
    }, 1000);

});
