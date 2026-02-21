document.getElementById('cashout-btn').addEventListener('click', function () {
    const cashoutNumber = getValueFromInput('cashout-number');
    if (cashoutNumber.length !== 11) {
        alert('invalid');
        return;
    }
    const cashoutAmount = getValueFromInput('cashout-amount');
    const currentBalance = getBalance();
    const newBalance = currentBalance - Number(cashoutAmount);
    console.log(newBalance);
    if (newBalance < 0) {
        alert('Invalid Amount')
        return;
    }
    const cashoutPin = getValueFromInput('cashout-pin');
    if (cashoutPin == '1111') {
        alert('cashout successful')
        console.log(newBalance);
        setBalance(newBalance)
    }
    else {
        alert('Invalid');
        return;
    }

})
// document.getElementById('cashout-btn').addEventListener('click', function () {
//     const cashoutNumberInput = document.getElementById('cashout-number');
//     const cashoutNumber = cashoutNumberInput.value;
//     console.log(cashoutNumber);

//     const cashoutAmountInput = document.getElementById('cashout-amount');
//     const cashoutAmount = cashoutAmountInput.value;
//     console.log(cashoutAmount);

//     const balanceElement = document.getElementById('balance');
//     const balance = balanceElement.innerText;
//     console.log(balance);

//     const newBalance = Number(balance) - Number(cashoutAmount);
//     if (newBalance < 0) {
//         alert('Invalid');
//         return;
//         console.log(newBalance)

//     }
//     const cashoutPinInput = document.getElementById('cashout-pin');
//     const cashoutPin = cashoutPinInput.value;
//     if (cashoutPin == '1111') {
//         alert('cashout successful')
//         console.log(newBalance);
//         balanceElement.innerText = newBalance;
//     }
//     else {
//         alert('Invalid');
//         return;
//     }


// })