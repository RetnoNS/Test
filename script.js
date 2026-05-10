let mode = "forward";

let level = 1;

let trial = 1;

let digits = [];

let forwardScore = 0;

let backwardScore = 0;


// =======================
// JUMLAH DIGIT
// =======================
function getDigitCount(){

  if(level === 1){
    return 2;
  }

  return level + 1;
}


// =======================
// START TEST
// =======================
function startTest(){

  document.getElementById("instruction")
    .classList.add("hidden");

  document.getElementById("forwardIntro")
    .classList.remove("hidden");
}


// =======================
// START FORWARD
// =======================
function startForwardTest(){

  mode = "forward";

  level = 1;

  trial = 1;

  document.getElementById("forwardIntro")
    .classList.add("hidden");

  document.getElementById("test")
    .classList.remove("hidden");

  nextTrial();
}


// =======================
// START BACKWARD
// =======================
function startBackwardTest(){

  mode = "backward";

  level = 1;

  trial = 1;

  document.getElementById("backwardIntro")
    .classList.add("hidden");

  document.getElementById("test")
    .classList.remove("hidden");

  nextTrial();
}


// =======================
// NEXT TRIAL
// =======================
function nextTrial(){

  document.getElementById("feedback")
    .innerText = "";

  document.getElementById("inputArea")
    .classList.add("hidden");


  // ===================
  // SELESAI SEMUA LEVEL
  // ===================
  if(level > 8){

    if(mode === "forward"){

      document.getElementById("test")
        .classList.add("hidden");

      document.getElementById("backwardIntro")
        .classList.remove("hidden");

      return;

    }else{

      showResult();

      return;
    }
  }


  // ===================
  // UI INFO
  // ===================
  document.getElementById("mode")
    .innerText = mode.toUpperCase();

  document.getElementById("level")
    .innerText = "Level " + level;

  document.getElementById("trialInfo")
    .innerText = "Trial " + trial + "/3";


  // ===================
  // NOTE LATIHAN
  // ===================
  if(level === 1){

    document.getElementById("note")
      .innerText =
      "Level 1 adalah latihan (tidak dinilai)";

  }else{

    document.getElementById("note")
      .innerText = "";
  }


  // ===================
  // GENERATE DIGIT
  // ===================
  digits = [];

  let count = getDigitCount();

  for(let i = 0; i < count; i++){

    digits.push(
      Math.floor(Math.random() * 9)
    );
  }


  // ===================
  // WARNING
  // ===================
  // WARNING HANYA DI TRIAL 1
    if(trial === 1){

    showWarning();
  
  }else{
  
    showDigits();
  }
}


// =======================
// WARNING LEVEL
// =======================
function showWarning(){

  let warning =
    document.getElementById("warning");

  let countdown = 3;

  let digitCount =
    getDigitCount();


  // HIDE INFO
  document.getElementById("mode")
    .style.display = "none";

  document.getElementById("level")
    .style.display = "none";

  document.getElementById("trialInfo")
    .style.display = "none";

  document.getElementById("note")
    .style.display = "none";


  function renderWarning(){

    warning.innerHTML =

      "<span style='font-size:36px; font-weight:bold; color:black;'>LEVEL "
      + level +
      "</span>"

      +

      "<br><br>"

      +

      "<span style='font-size:24px; font-weight:bold; color:black;'>Level ini terdiri dari "
      + digitCount +
      " digit angka</span>"

      +

      "<br><br><br>"

      +

      "<span style='font-size:30px; font-weight:bold; color:#764ba2;'>Dimulai dalam "
      + countdown +
      "</span>";
  }

  renderWarning();


  let interval = setInterval(() => {

    countdown--;

    if(countdown > 0){

      renderWarning();

    }else{

      clearInterval(interval);

      warning.innerHTML = "";


      // SHOW INFO
      document.getElementById("mode")
        .style.display = "block";

      document.getElementById("level")
        .style.display = "block";

      document.getElementById("trialInfo")
        .style.display = "block";

      document.getElementById("note")
        .style.display = "block";


      showDigits();
    }

  },1000);
}


// =======================
// SHOW DIGITS
// =======================
function showDigits(){

  let digitDiv =
    document.getElementById("digit");

  digitDiv.innerText = "";

  let i = 0;

  let interval = setInterval(() => {

    digitDiv.innerText +=
      digits[i] + " ";

    i++;

    if(i >= digits.length){

      clearInterval(interval);

      setTimeout(() => {

        digitDiv.innerText = "";

        document.getElementById("inputArea")
          .classList.remove("hidden");

      },1000);
    }

  },1000);
}


// =======================
// SUBMIT ANSWER
// =======================
function submitAnswer(){

  let ans =
    document.getElementById("answer")
    .value.trim();

  document.getElementById("answer")
    .value = "";


  let correct =
    digits.join("");


  if(mode === "backward"){

    correct =
      digits.slice().reverse().join("");
  }


  let isCorrect =
    ans === correct;


  // FEEDBACK
  if(isCorrect){

    document.getElementById("feedback")
      .innerText = "Correct";

  }else{

    document.getElementById("feedback")
      .innerText = "Wrong";
  }


  // SCORE
  if(isCorrect && level >= 2){

    if(mode === "forward"){

      forwardScore++;

    }else{

      backwardScore++;
    }
  }


  // NEXT TRIAL
  setTimeout(() => {

    if(trial < 3){

      trial++;

    }else{

      trial = 1;

      level++;
    }

    nextTrial();

  },1000);
}


// =======================
// RESULT
// =======================
function showResult(){

  document.getElementById("test")
    .classList.add("hidden");

  document.getElementById("result")
    .classList.remove("hidden");


  document.getElementById("forwardResult")
    .innerText =
    "Forward Score: "
    + forwardScore +
    "/21";


  document.getElementById("backwardResult")
    .innerText =
    "Backward Score: "
    + backwardScore +
    "/21";
}