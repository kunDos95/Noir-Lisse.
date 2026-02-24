let currentQuestion = 0;
let questions;

document.addEventListener("DOMContentLoaded", function(){

  questions = document.querySelectorAll(".question");
  const radios = document.querySelectorAll('input[type="radio"]');
  const totalQuestions = questions.length;

  function showQuestion(index){
    questions.forEach(q => q.classList.remove("active"));
    questions[index].classList.add("active");
  }

  showQuestion(0); // แสดงข้อแรก

  radios.forEach(radio => {
    radio.addEventListener("change", function(){

      // Progress Bar
      const answered = new Set();
      document.querySelectorAll('input[type="radio"]:checked')
      .forEach(r => answered.add(r.name));

      const percent = (answered.size / totalQuestions) * 100;
      const bar = document.getElementById("progressBar");

      if(bar){
        bar.style.width = percent + "%";
      }

      // 🔥 เลื่อนไปคำถามถัดไป
      if(currentQuestion < questions.length - 1){
        currentQuestion++;
        showQuestion(currentQuestion);
      }

    });
  });

});

function calculateResult(){

  const totalQuestions = document.querySelectorAll(".question").length;
  const answered = document.querySelectorAll('input[type="radio"]:checked').length;

  if(answered < totalQuestions){
    alert("Please answer all questions before seeing your result ✨");
    return;
  }

  // ---- โค้ดเดิมของคุณเริ่มต่อจากตรงนี้ ----

  let calm = 0;
  let romantic = 0;
  let fresh = 0;

  const answers = document.querySelectorAll('input[type="radio"]:checked');

  answers.forEach(answer => {
    if(answer.value === "calm") calm++;
    if(answer.value === "romantic") romantic++;
    if(answer.value === "fresh") fresh++;
  });

  const resultTitle = document.getElementById("result-title");
  const resultText = document.getElementById("result-text");

  if(calm >= romantic && calm >= fresh){

  resultTitle.innerHTML = "Velour Silence";

  resultText.innerHTML =
    "<strong>Top:</strong> White Tea, Bergamot<br>" +
    "<strong>Heart:</strong> Lavender, Chamomile<br>" +
    "<strong>Base:</strong> White Musk, Sandalwood<br><br>" +
    "A soft whisper of serenity. Velour Silence wraps you in quiet warmth, calming restless thoughts and restoring inner balance. Like silk against the skin — gentle, refined, unforgettable.";

}

else if(romantic >= calm && romantic >= fresh){

  resultTitle.innerHTML = "Éclat d’Amour";

  resultText.innerHTML =
    "<strong>Top:</strong> Rose Petals, Red Berries<br>" +
    "<strong>Heart:</strong> Jasmine, Sakura<br>" +
    "<strong>Base:</strong> Vanilla, Amber<br><br>" +
    "A golden glow of affection. Éclat d’Amour blooms with tender warmth, embracing you in softness and quiet passion. A scent that lingers like a beautiful memory.";

}
if(answered < totalQuestions){
  const warning = document.createElement("div");
  warning.innerHTML = "Please complete all questions ✨";
  warning.style.color = "#d4af37";
  warning.style.textAlign = "center";
  warning.style.marginTop = "20px";

  document.querySelector(".quiz-card").appendChild(warning);

  return;
}

else{

  resultTitle.innerHTML = "Lumière Pure";

  resultText.innerHTML =
    "<strong>Top:</strong> Lemon Zest, Pear<br>" +
    "<strong>Heart:</strong> Eucalyptus, Green Tea<br>" +
    "<strong>Base:</strong> Cedarwood, Soft Musk<br><br>" +
    "A breath of clarity. Lumière Pure awakens the senses with refined freshness, clearing the mind and elevating your energy. Effortlessly elegant, endlessly refreshing.";

}

  document.getElementById("result-section").style.display = "block";
}