export function setupPomodoro(){

  const timerDisplay =
    document.getElementById(
      "timerDisplay"
    );

  const startBtn =
    document.getElementById(
      "startBtn"
    );

  const pauseBtn =
    document.getElementById(
      "pauseBtn"
    );

  const resetBtn =
    document.getElementById(
      "resetBtn"
    );

  let totalSeconds = 25 * 60;

  let timerInterval = null;

  function updateDisplay(){

    const minutes =
      Math.floor(totalSeconds / 60);

    const seconds =
      totalSeconds % 60;

    const formattedTime =

      `${String(minutes).padStart(2,"0")}
       :
       ${String(seconds).padStart(2,"0")}`;


    timerDisplay.textContent =
      formattedTime;

  }

  function startTimer(){


    if(timerInterval !== null) return;

    timerInterval = setInterval(()=>{

      if(totalSeconds <= 0){

        clearInterval(timerInterval);

        timerInterval = null;

        alert("Pomodoro Complete!");

        return;

      }

      totalSeconds--;

      updateDisplay();

    },1000);

  }

  function pauseTimer(){

    clearInterval(timerInterval);

    timerInterval = null;

  }

  function resetTimer(){

    clearInterval(timerInterval);

    timerInterval = null;

    totalSeconds = 25 * 60;

    updateDisplay();

  }

  startBtn.addEventListener(
    "click",
    startTimer
  );

  pauseBtn.addEventListener(
    "click",
    pauseTimer
  );

  resetBtn.addEventListener(
    "click",
    resetTimer
  );


  updateDisplay();

}