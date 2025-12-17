document.getElementById("convertBtn").addEventListener("click", convert);

async function convert() {
    const amount = document.getElementById("amount").value;
    const from = document.getElementById("fromCurrency").value;
    const to = document.getElementById("toCurrency").value;
    const result = document.getElementById("result");

    if (amount === "" || amount <= 0) {
        result.innerText = "Please enter a valid amount.";
        return;
    }

    result.innerText = "Checking exchange rate...";

    try {
        const response = await fetch(
            `https://api.exchangerate-api.com/v4/latest/${from}`
        );
        const data = await response.json();
        const rate = data.rates[to];

        const converted = amount * rate;
        result.innerText =
            `Your money is worth ${converted.toFixed(2)} ${to}.`;
    } catch (error) {
        result.innerText =
            "Could not get exchange rate. Check your internet.";
    }
}
