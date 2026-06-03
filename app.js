const container = document.getElementById("lessonContainer");

function renderLessons() {

  container.innerHTML = "";

  lessons.forEach(lesson => {

    const div = document.createElement("div");
    div.className = "lesson-card";

    div.innerHTML = `

      <h2>Day ${lesson.day} - ${lesson.title}</h2>

      <h3>${lesson.phrase}</h3>

      <p><b>English:</b> ${lesson.english}</p>
      <p><b>Pronunciation:</b> ${lesson.pronunciation}</p>

      <button onclick="speakKannada('${lesson.phrase}')">
        🔊 Listen Male Voice
      </button>

      <button onclick="startSpeechRecognition()">
        🎤 Practice Speaking
      </button>

      <button onclick="markComplete(${lesson.day})">
        ✅ Mark Complete
      </button>

      <div class="quiz">
        <p><b>Quiz:</b> ${lesson.quiz}</p>

        <input type="text" id="quiz-${lesson.day}">

        <button onclick="checkQuiz(${lesson.day}, '${lesson.answer}')">
          Submit Quiz
        </button>

        <div id="quiz-result-${lesson.day}"></div>
      </div>

      <div class="writing-practice">
        <h4>✍ Kannada Writing Practice</h4>

        <textarea placeholder="Write Kannada here..."></textarea>
      </div>

    `;

    container.appendChild(div);
  });

  updateDashboard();
}

function speakKannada(text) {

  const speech = new SpeechSynthesisUtterance(text);
renderLessons();