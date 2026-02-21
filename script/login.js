document.getElementById('login-btn').addEventListener('click', function () {
    // console.log('login btn clicked');
    // 1-get the mobile number
    const numberInput = document.getElementById('input-number');
    const contactNumber = numberInput.value;
    console.log(contactNumber)
    // 2-grt the pin
    const inputPin = document.getElementById('input-pin');
    const pinNumber = inputPin.value;
    console.log(pinNumber);
    // 3-match mobile nd pin
    if (contactNumber == '01568646123' && pinNumber == '1111') {
        alert('login success');
        window.location.assign('./homepage.html');
    }
    else {
        alert('login failed');
        return;
    }
})