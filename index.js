const loginbtn = document.getElementById('btn1');
const mobilenumber = document.getElementById("mobileNumber");
const piNumbers = document.getElementById('pinNumber');



loginbtn.addEventListener("click", (e) => {
  e.preventDefault();
  
  const number = 0123456789;
  const pin = 1234;

  const NumbervalueConverted = parseInt(mobilenumber.value);
  const pinValueconverted = parseInt(piNumbers.value);

  if (NumbervalueConverted === number && pinValueconverted === pin) {
    window.location.href="./home.html"
  }
  else {
    alert("Please Sure that you login Number (0123456789) and Pin(1234)")
  }
})
