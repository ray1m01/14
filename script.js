document.addEventListener("DOMContentLoaded", () => {
  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const cat = document.getElementById("mainCat");
  const message = document.getElementById("answerMessage");

  const happyCat = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnIped5RY-co-iUS85J_cJdosrL8ca8QQiDQ&s";
  const sadCat = "https://img-webcalypt.ru/img/thumb/lg/images/meme-templates/56tuCUDzOMhIhwb9qeRCLlT0FMYZtR7J.jpg.jpg";

  function sendAnswer(answer) {
    emailjs.send("service_h4643gd", "template_63eq9qk", {
      answer: answer
    }).then(function() {
      message.innerText = "Жауап жіберілді ❤️";
    }).catch(function(error) {
      console.error("EmailJS қатесі:", error);
      message.innerText = "Жауап жіберілмеді, бірақ сезімім қабылданды 💕";
    });
  }

  yesBtn.addEventListener("click", () => {
    cat.src = happyCat;
    sendAnswer("ИӘ 💖");
  });

  noBtn.addEventListener("click", () => {
    cat.src = sadCat;
    sendAnswer("ЖОҚ 💔");
  });
});