const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
	e.preventDefault();
	const firstname = document.getElementById('firstname').value;
const lastname = document.getElementById('lastname').value;
	const email = document.getElementById('email').value;
	const message = document.getElementById('message').value;
                  
 	// Add code to send email or perform other actions
	alert("Thank you for contacting us,"+ firstname +" "+ lastname  +"!We will get back to you soon.");
// Reset the form
  document.getElementById("contact-form").reset();
});

