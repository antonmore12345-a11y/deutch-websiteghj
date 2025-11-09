const courseButtons = document.querySelectorAll(".course-btn");
const exerciseSection = document.getElementById("exercise");
const finishSection = document.getElementById("finish");
const courseSelect = document.getElementById("courseSelect");

const taskTitle = document.getElementById("taskTitle");
const taskText = document.getElementById("taskText");
const feedback = document.getElementById("feedback");
const userAnswer = document.getElementById("userAnswer");
const checkBtn = document.getElementById("checkBtn");
const backBtn = document.getElementById("backBtn");
const difficultyEl = document.getElementById("difficulty");
const progressBar = document.getElementById("progressBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const finishBtn = document.getElementById("finishBtn");
const finishText = document.getElementById("finishText");

let currentCourse="", currentIndex=0, currentTask=null;

// ----------------- Словари -----------------
const vocab = {
  A1:[["Hallo","привет"],["Haus","дом"],["Hund","собака"],["Buch","книга"],["Stuhl","стул"],["Tisch","стол"]],
  A2:[["Frühstück","завтрак"],["Mittagessen","обед"],["Reise","путешествие"],["Wetter","погода"],["Freundschaft","дружба"]],
  B1:[["Entscheidung","решение"],["Verantwortung","ответственность"],["Umwelt","окружающая среда"],["Zukunft","будущее"]],
  B2:[["Bewusstsein","сознание"],["Nachhaltigkeit","устойчивость"],["Globalisierung","глобализация"],["Freiheit","свобода"]]
};

// ----------------- Шаблоны -----------------
const templates=[
  (de,ru,i)=>`Переведи слово "${de}" на русский. (№${i})`,
  (de,ru,i)=>`Что означает "${de}"? (вариант ${i})`,
  (de,ru,i)=>`Как будет по-немецки "${ru}"? (№${i})`,
  (de,ru,i)=>`Напиши перевод: ${de} → ? (вариант ${i})`,
  (de,ru,i)=>`Дай немецкий эквивалент слова "${ru}". (№${i})`
];

// ----------------- Утилита -----------------
function normalize(s){return s.toLowerCase().replace(/[.,!?"«»()]/g,"").trim();}

// ----------------- Генератор заданий -----------------
function taskGenerator(courseName, total=22500){
  let count=0;
  return {
    next:function(){
      if(count>=total) return null;
      const dict=vocab[courseName];
      const pair=dict[count % dict.length];
      const template=templates[count % templates.length];
      const idx=count + Math.floor(Math.random()*1000);
      const question=template(pair[0],pair[1],idx);
      const answer=normalize(pair[1]);
      const difficulty=Math.min(5, Math.ceil((count+1)/(total/5)));
      count++;
      return {id:count, question, answer, difficulty};
    }
  }
}

// ----------------- Генераторы для курсов -----------------
const courses = {
  A1: taskGenerator("A1"),
  A2: taskGenerator("A2"),
  B1: taskGenerator("B1"),
  B2: taskGenerator("B2")
};

// ----------------- UI -----------------
function showCourseSelection(){
  courseSelect.classList.remove("hidden");
  exerciseSection.classList.add("hidden");
  finishSection.classList.add("hidden");
}

function startCourse(level){
  currentCourse=level;
  currentIndex=0;
  courseSelect.classList.add("hidden");
  exerciseSection.classList.remove("hidden");
  progressBar.max=22500;
  nextTask();
}

function nextTask(){
  currentTask=courses[currentCourse].next();
  if(!currentTask){
    showFinish();
    return;
  }
  currentIndex++;
  taskTitle.textContent=`Курс ${currentCourse} — Задание ${currentIndex} из 22500`;
  taskText.textContent=currentTask.question;
  difficultyEl.textContent=`Сложность: ${currentTask.difficulty}/5`;
  progressBar.value=currentIndex;
  feedback.textContent="";
  userAnswer.value="";
  finishBtn.classList.toggle("hidden", currentIndex<22500);
}

// ----------------- События -----------------
courseButtons.forEach(btn=>btn.addEventListener("click",()=>startCourse(btn.dataset.level)));
checkBtn.addEventListener("click",()=>{
  if(!currentTask) return;
  const input=normalize(userAnswer.value||"");
  if(!input){ feedback.textContent="Введите ответ."; return; }
  if(input===currentTask.answer){
    feedback.textContent="✅ Правильно!";
  } else feedback.textContent=`❌ Неправильно. Ответ: "${currentTask.answer}"`;
});
nextBtn.addEventListener("click",nextTask);
finishBtn.addEventListener("click",showFinish);
backBtn.addEventListener("click",showCourseSelection);

function showFinish(){
  exerciseSection.classList.add("hidden");
  finishSection.classList.remove("hidden");
  finishText.textContent=`Курс ${currentCourse} завершён после ${currentIndex} заданий!`;
}

showCourseSelection();


