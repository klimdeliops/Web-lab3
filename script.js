let loginform = document.querySelector(".loginform");
let signupform = document.querySelector(".signupform");
let deliveryform = document.querySelector(".deliveryform");
let nextToDataBtn = document.getElementById("nextToData");
let backToOrderBtn = document.getElementById("backToOrder");
let nextToDeliveryBtn = document.getElementById("nextToDelivery");
let backToDataBtn = document.getElementById("backToData");

function validateForm() {
  const requiredFields = [
    document.getElementById("soup"),
    document.getElementById("main"),
    document.getElementById("drink"),
    document.getElementById("name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("address"),
  ];

  let isValid = true;

  for (let field of requiredFields) {
    if (!field.value.trim()) {
      field.style.borderColor = "red";
      isValid = false;
    } else {
      field.style.borderColor = "#ddd";
    }
  }

  if (!isValid) {
    const firstInvalidField = requiredFields.find(
      (field) => !field.value.trim()
    );
    if (firstInvalidField) {
      firstInvalidField.focus();
    }
  }

  return isValid;
}

function goToDataPage() {
  loginform.style.left = "-100%";
  signupform.style.left = "0";
  deliveryform.style.left = "100%";
}

function goToOrderPage() {
  loginform.style.left = "0";
  signupform.style.left = "100%";
  deliveryform.style.left = "200%";
}

function goToDeliveryPage() {
  loginform.style.left = "-100%";
  signupform.style.left = "-100%";
  deliveryform.style.left = "0";
}

function goBackToDataPage() {
  loginform.style.left = "-100%";
  signupform.style.left = "0";
  deliveryform.style.left = "100%";
}

document.querySelectorAll('input[name="deliveryTime"]').forEach((radio) => {
  radio.addEventListener("change", function () {
    document.getElementById("scheduledTime").style.display =
      this.value === "scheduled" ? "block" : "none";
  });
});

function formatPhone(input) {
    let cursorPos = input.selectionStart;
    
    let value = input.value.replace(/\D/g, "");
    
    if (value.startsWith("7")) {
        value = "8" + value.substring(1);
    } else if (!value.startsWith("8") && value.length > 0) {
        value = "8" + value;
    }
    
    if (value.length > 11) {
        value = value.substring(0, 11);
    }
    
    let formattedValue = "";
    for (let i = 0; i < value.length; i++) {
        if (i === 1) formattedValue += "-";
        if (i === 4) formattedValue += "-";
        if (i === 7) formattedValue += "-";
        if (i === 9) formattedValue += "-";
        formattedValue += value[i];
    }
    
    input.value = formattedValue;
    
    let addedChars = 0;
    if (cursorPos > 1) addedChars++;
    if (cursorPos > 4) addedChars++;
    if (cursorPos > 7) addedChars++;
    if (cursorPos > 9) addedChars++;
    
    input.setSelectionRange(cursorPos + addedChars, cursorPos + addedChars);
}

nextToDataBtn.addEventListener("click", goToDataPage);
backToOrderBtn.addEventListener("click", goToOrderPage);
nextToDeliveryBtn.addEventListener("click", goToDeliveryPage);
backToDataBtn.addEventListener("click", goBackToDataPage);

document.querySelector('.clear-btn').addEventListener('click', function(e) {
    setTimeout(() => {
        goToOrderPage();
    }, 100);
});

document.getElementById('orderForm').addEventListener('reset', function() {
    setTimeout(() => {
        goToOrderPage();
    }, 100);
});

document.getElementById("submitOrder").addEventListener("click", function (e) {
  e.preventDefault();

  if (!validateForm()) {
    alert("Пожалуйста, заполните все обязательные поля");
    return;
  }

  const formData = {
    soup: document.getElementById("soup").value,
    main: document.getElementById("main").value,
    drink: document.getElementById("drink").value,
    comment: document.getElementById("comment").value,
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    marketing: document.getElementById("marketing").checked ? "Да" : "Нет",
    address: document.getElementById("address").value,
    deliveryTimeValue:
      document.querySelector('input[name="deliveryTime"]:checked').value ===
      "scheduled"
        ? document.getElementById("deliveryTime").value
        : "Как можно скорее",
  };

  const webAppUrl =
    "https://script.google.com/macros/s/AKfycbxopcW17pJvUrIcbjObXVRNN3xgdPYE8CjnHLsJfHcL59oJlZvC2ewgMbRSP7SSdWGzuQ/exec";

  const hiddenForm = document.createElement("form");
  hiddenForm.method = "POST";
  hiddenForm.action = webAppUrl;
  hiddenForm.target = "_blank";
  hiddenForm.style.display = "none";

  for (const key in formData) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = formData[key];
    hiddenForm.appendChild(input);
  }

  document.body.appendChild(hiddenForm);
  hiddenForm.submit();
  document.body.removeChild(hiddenForm);

  alert("✅ Заказ успешно оформлен! Данные отправлены в Google Таблицу.");
  document.getElementById("orderForm").reset();
  goToOrderPage();
});