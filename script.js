let generatedOTP = "";
let timeLeft = 30;
let timerInterval;

function generateOTP(){
    generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
    document.getElementById("otpDisplay").innerText = generatedOTP;
    document.getElementById("message").innerText = "";
    startTimer();
}

function startTimer(){
    clearInterval(timerInterval);
    timeLeft = 30;
    document.getElementById("timer").innerText = `OTP expires in ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `OTP expires in ${timeLeft}s`;

        if(timeLeft === 0){
            clearInterval(timerInterval);
            generatedOTP = "";
            document.getElementById("otpDisplay").innerText = "------";
            document.getElementById("timer").innerText = "OTP expired";
        }
    }, 1000);
}

function copyOTP(){
    if(generatedOTP === ""){
        alert("Generate OTP first");
        return;
    }
    navigator.clipboard.writeText(generatedOTP);
    alert("OTP copied successfully");
}

function verifyOTP(event){
    event.preventDefault();
    let userOtp = document.getElementById("userOtp").value;

    if(userOtp === generatedOTP){
        document.getElementById("message").innerText = "OTP Verified Successfully ✅";
        document.getElementById("message").style.color = "green";
        clearInterval(timerInterval);
    }else{
        document.getElementById("message").innerText = "Invalid OTP ❌";
        document.getElementById("message").style.color = "red";
    }
}
