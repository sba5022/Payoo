document.getElementById('add-money-btn').addEventListener('click', function () {
    //get bank account
    const bankAccount = getValueFromInput('add-money-bank');
    if (bankAccount == 'Select Bank') {
        alert('please select a bank');
        return;
    }
    //get bank account number
    const accno = getValueFromInput('add-money-number')
    if (accno.length !== 11) {
        alert('Invalid account number');
        return;
    }
    //get ammount
    const amount = getValueFromInput('add-money-amount');
    const newBalance = getBalance() + Number(amount);
    const cashoutPin = getValueFromInput('add-money-pin');
    if (cashoutPin == '1111') {
        alert('add money success');
        setBalance(newBalance);
    }
    else {
        alert('Invalid Pin')
    }
    return;
})