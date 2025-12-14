function validateForm() {
  var name = document.getElementById('name').value;
  var surname = document.getElementById('surname').value;
  var phone = document.getElementById('phone').value;
  var email = document.getElementById('email').value;
  var message = document.getElementById('message').value;
  var errorMessage = document.getElementById('error-message');

  
  var emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  var phonePattern = /^[0-9]{9,15}$/;

  if (name === "" || surname === "" || phone === "" || email === "" || message === "") {
      errorMessage.textContent = "Niste ispravno popunili sva polja.";
  } else if (!emailPattern.test(email)) {
      errorMessage.textContent = "Unesite ispravnu email adresu.";
  } else if (!phonePattern.test(phone)) {
      errorMessage.textContent = "Unesite ispravan telefonski broj.";
  } else {
      errorMessage.textContent = "";
  
      alert("Podaci su uspješno poslani!");
  }
}

function openAlert(){
  alert("Proizvod je uspiješno dodan u korpu!")
}


let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
 
  slides[slideIndex-1].style.display = "block";

}


