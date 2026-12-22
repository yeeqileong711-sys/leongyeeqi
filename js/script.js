//1. Select HTML elements form the page
const contactForm = document.getElementById("contactForm");
const messageBox = document.getElementById("formMessage");
const resetBtn = document.querySelector(".btn-reset");

//2. Listen for when the user clicks "Send Message"
contactForm.addEventListener("submit", function(event) {
    //Prevent the broswer from reloading the page 
    event.preventDefault();

//Read and trim extra space from input values
  const fullname = document .getElementById("fullname").value.trim();
  const email = document .getElementById("email").value.trim();
  const purposeSelect = document.getElementById("purpose");
  const purposeText = purposeSelect.options[purposeSelect.selectIndex].text;
  const message = document.getElementById("message").value.trim();

  //clear previous message styling
  messageBox.className ="";

  //check 1. Required fields must not be empty
  if (fullname === "" || email ==="" ||message ===""){
    messageBox.textContent ="Please fill in your full name , email and message.";
    messageBox.className ="msg-error";
    return;
  }
  //check 2. basic email format validation
  if (!email.includes("@") || !email.includes(".")){
    messageBox.textContent ="Please enter a valid email address.";
    messageBox.className ="msg-error";
    return;
  }
  //3. check 3. Minimum message length
  if (message.length < 10){
    messageBox.textContent  ="Your message must be at least 10 characters long .";
    messageBox.className  ="msg-error";
    return;
  }

  //check 4. Optional phone number validation
  const phone = document.getElementById("phone").value.trim();
  const digitsOnly = phone.replace(/-/g, "");
  const isValidPhoneChars = /^[0-9-]+$/.test(phone);

  if (phone !== "" && (!isValidPhoneChars || digitsOnly.length < 9)) {
    messageBox.textContent =
      "Please enter a valid phone number (digits and hyphens only, at least 9 digits).";
    messageBox.className = "msg-error";
    return;
  }

  //Success :Show confirmation message and clear the form 
  messageBox.textContent  = `Thank you, ${fullname}! Your "${purposeText}" message has been received.`; 
  messageBox.className ="msg-success";
  contactForm.reset();
});

//3. Clear the feedback message when clicking "Clear Form"
resetBtn.addEventListener("click",function(){
  messageBox.textContent ="";
  messageBox.className ="";
});
//4. Live character counter for message textarea
const messageInput = document.getElementById("message");
const charCount = document.getElementById("charCount");

messageInput.addEventListener("input", function () {
  charCount.textContent = ${messageInput.value.length} 
});