//function value + Converted
function getConverted(id) {
  const getId = document.getElementById(id);
  const getValue = getId.value;
  const getconvert = parseInt(getValue);
  return getconvert
}

//function value
function getValue(id) {
  const getid = document.getElementById(id);
  const getvalue = getid.value;
  return getvalue;
}



//function to get inner text

function getinnertext(id) {
  const element = document.getElementById(id);
  const elemetvalue = element.innerText;
  const elementConvernumber = parseInt(elemetvalue);
  return elementConvernumber;
}


//function to set innertext

function setInnertext(value) {
  const availableBalance = document.getElementById('main-balance');
  availableBalance.innerText = value;
}

//function toggle

function handletoogle(id) {
  const From = document.getElementsByClassName('form');
  for (const frm of From) {
    frm.style.display = "none";
  }
  document.getElementById(id).style.display="block"
}



const validpin = 1234;
document.getElementById('btn').addEventListener("click", function(e){
  e.preventDefault();
  const BankName = getValue('Bank');
  const Acount = getValue('AccountNumber');
 
  const Money = getConverted('Add-money');
  const pinNumber = getConverted('pinNumber');
  const Available = getinnertext('main-balance')


  if (BankName === "Select Bank") {
    alert("Please select a bank");
    return;
  }

  if (Acount.length < 11) {
    alert('please Enter 11 Digit Number');
    return;
  }
 
   if (!Money || parseInt(Money) <= 100) {
    alert("You cant Add_Money under 100$");
    return;
  }

  if (pinNumber !== validpin) {
    alert('please give your valid pin number');
    return;
  }
  const total = Money + Available;
  setInnertext(total);
})





// toggole

// document.getElementById("add-money-btn").addEventListener('click', () => {
//   document.getElementById('Cahout-parent').style.display = "none";
//   document.getElementById('add-money-parent').style.display = "block";
// })
// document.getElementById("cashout-btn").addEventListener('click', () => {
//   document.getElementById('add-money-parent').style.display = "none";
//   document.getElementById('Cahout-parent').style.display = "block";
// })

//  Add money
document.getElementById('add-money-btn').addEventListener('click', () => {
  handletoogle('add-money-parent');
  
  const FromBtn = document.getElementsByClassName('form-btn');
  for (const from of FromBtn) {
    from.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    from.classList.add("border-gray-300");
  }
  document.getElementById('add-money-btn').classList.remove("border-gray-300");
document.getElementById('add-money-btn').classList.add("border-[#0874f2]","bg-[#0874f20d]");

})

// Cashout

document.getElementById('cashout-btn').addEventListener('click', () => {
  handletoogle('Cahout-parent');

  const FromBtn = document.getElementsByClassName('form-btn');
  for (const from of FromBtn) {
    from.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    from.classList.add("border-gray-300");
  }
  document.getElementById('cashout-btn').classList.remove("border-gray-300");
  document.getElementById('cashout-btn').classList.add("border-[#0874f2]", "bg-[#0874f20d]");

 

})


//transfer-money btn

document.getElementById("transferMoney-btn").addEventListener('click', () => {
  handletoogle('transfer-parent');

  const FromBtn = document.getElementsByClassName('form-btn');
  for (const from of FromBtn) {
    from.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    from.classList.add("border-gray-300");
  }
  document.getElementById('transferMoney-btn').classList.remove("border-gray-300");
  document.getElementById('transferMoney-btn').classList.add("border-[#0874f2]","bg-[#0874f20d]");

})

document.getElementById("Bill-btn").addEventListener('click', () => {
  handletoogle('Bill-parent');

  const FromBtn = document.getElementsByClassName('form-btn');
  for (const from of FromBtn) {
    from.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    from.classList.add("border-gray-300");
  }
  document.getElementById('Bill-btn').classList.remove("border-gray-300");
  document.getElementById('Bill-btn').classList.add("border-[#0874f2]","bg-[#0874f20d]");

})

document.getElementById("history").addEventListener('click', () => {
  handletoogle('Transiction');

  const FromBtn = document.getElementsByClassName('form-btn');
  for (const from of FromBtn) {
    from.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    from.classList.add("border-gray-300");
  }
  document.getElementById('history').classList.remove("border-gray-300");
  document.getElementById('history').classList.add("border-[#0874f2]","bg-[#0874f20d]");

})




document.getElementById("Bonus").addEventListener('click', () => {
  // const Form = document.getElementsByClassName('form');
 
  // for (const frm of Form) {
  //   frm.style.display = "none";
  // }
  // document.getElementById("getbouns-parent").style.display = "block";

  handletoogle('getbouns-parent');

  const FromBtn = document.getElementsByClassName('form-btn');
  for (const from of FromBtn) {
    from.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    from.classList.add("border-gray-300");
  }
  document.getElementById('Bonus').classList.add("border-[#0874f2]","bg-[#0874f20d]");
  document.getElementById('Bonus').classList.remove("border-gray-300");

})
















//withdraw


const withdrawbtn = document.getElementById('btn2');
const ValidPin = 1234;

withdrawbtn.addEventListener("click", (e) => {
  e.preventDefault();

  const TotalMoney = getinnertext('main-balance');
  const withdrawBalance = getConverted('withdraw');

  const AgentNumber = getValue('agentNmber');
  const PinNmber = getConverted('Pin2');

  // ========== VALIDATIONS ==========

  // Agent Number validation
  if (!AgentNumber || AgentNumber.length !== 11 || isNaN(AgentNumber)) {
    alert('❌ Please enter a valid 11-digit agent number');
    return;
  }

  // Withdraw empty or NaN
  if (!withdrawBalance || isNaN(withdrawBalance) || withdrawBalance <= 0) {
    alert('❌ Please enter a valid withdraw amount');
    return;
  }

  // Pin check
  if (PinNmber !== ValidPin) {
    alert('❌ Wrong PIN! Try again.');
    return;
  }

  // Not enough balance
  if (withdrawBalance > TotalMoney) {
    alert('❌ You do not have enough balance to withdraw!');
    return;
  }

  // ========== SUCCESS ==========
  const DueBalance = TotalMoney - withdrawBalance;
  setInnertext(DueBalance);

  alert('✅ Withdraw Successful!');
});







document.getElementById('logout-btn').addEventListener('click', () => {
   window.location.href="./index.html"
})





// transition-all duration-[1500ms] hover:bg-red-400
//      hover:-translate-y-2 hover:rotate-x-6 hover:rotate-y-6
// [transform-style:preserve-3d] [perspective:800px] hover:font-bold
     
// <div id="transferMoney-btn" class=" form-btn flex flex-col items-center p-4 shadow-md rounded-lg bg-white cursor-pointer
      // transition-all duration-[1500ms] hover:bg-red-400
      // hover:-translate-y-2 hover:rotate-x-6 hover:rotate-y-6
      // [transform-style:preserve-3d] [perspective:800px] hover:font-bold">
      //   <img src="./assets/money1.png" class="h-8">
      //   <p class="text-xs mt-2">Transfer</p>
      // </div>