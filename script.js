const rates = {
    CZK: 1,
    EUR: 0.040,
    USD: 0.044,
    GBP: 0.034
};

let historyArray = [];

function convertCurrency() {

    try {

        const amount = parseFloat(document.getElementById("amount").value);
        const from = document.getElementById("fromCurrency").value;
        const to = document.getElementById("toCurrency").value;

        document.getElementById("error").innerText = "";

        if (isNaN(amount)) {
            throw "Zadejte číslo.";
        }

        if (amount <= 0) {
            throw "Částka musí být větší než 0.";
        }

        let amountInCZK = amount / rates[from];
        let result = amountInCZK * rates[to];

        result = Math.round(result * 100) / 100;

        document.getElementById("result").innerText =
            `Výsledek: ${result} ${to}`;

        const now = new Date();

        const record = `${amount} ${from} → ${result} ${to} | ${now.toLocaleString()}`;

        historyArray.push(record);

        localStorage.setItem("history", JSON.stringify(historyArray));

    }
    catch(error) {
        document.getElementById("error").innerText = error;
    }
    finally {
        console.log("Převod dokončen.");
    }
}

function showHistory() {

    const list = document.getElementById("historyList");

    const data = JSON.parse(localStorage.getItem("history")) || [];

    for (let i = 0; i < data.length; i++) {

        const li = document.createElement("li");
        li.innerText = data[i];
        list.appendChild(li);
    }
}