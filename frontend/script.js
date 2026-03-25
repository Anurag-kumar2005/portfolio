document.addEventListener("DOMContentLoaded", function () {

  const contactForm = document.getElementById("contactForm");
  const msg = document.getElementById("formMsg");

  contactForm.addEventListener("submit", function(e){
    e.preventDefault();

    emailjs.sendForm(
      "service_s2gofeq",
      "template_32ddp9f",
      this
    ).then(() => {
      msg.innerHTML = "Message sent successfully!";
      contactForm.reset();
    }).catch((error) => {
      console.log(error);
      msg.innerHTML = "Failed to send message.";
    });
  });

});
document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  const formData = {
    name: this.name.value,
    email: this.email.value,
    message: this.message.value
  };

  try {
    const res = await fetch("http://localhost:5000/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.json();
    document.getElementById("formMsg").innerText = data.message;

  } catch (err) {
    console.log(err);
  }
});