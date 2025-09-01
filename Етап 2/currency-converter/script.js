const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const resultEl = document.getElementById("result");

// Статичні курси відносно UAH
const rates = {
    USD: 40,   // 1 USD = 40 UAH
    EUR: 42,   // 1 EUR = 42 UAH
    UAH: 1
};

convertBtn.addEventListener("click", () => {
    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (!amount) return alert("Введіть суму");

    // Конвертація: спочатку у UAH, потім у потрібну валюту
    const amountInUAH = amount * rates[from];
    const converted = amountInUAH / rates[to];

    resultEl.textContent = converted.toFixed(2);
});
