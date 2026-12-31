
function askSubmit() {
  if (examSubmitted || !examQuestions.length) return;
  const ar = appState.expLang === 'ar';
  const left = examQuestions.length - Object.keys(examAnswers).length;
  const flagged = document.querySelectorAll('#exam-nav-grid .nav-dot.flag').length;
  const d = document.getElementById('submit-confirm');
  d.dir = ar ? 'rtl' : 'ltr';
  document.getElementById('sc-title').textContent = ar ? 'تسليم الامتحان؟' : 'Submit the exam?';
  document.getElementById('sc-info').textContent = ar ? `أسئلة بدون إجابة: ${left} • معلَّمة للمراجعة: ${flagged}` : `Unanswered: ${left} • Flagged: ${flagged}`;
  document.getElementById('sc-no').textContent = ar ? 'رجوع للامتحان' : 'Back to exam';
  document.getElementById('sc-yes').textContent = ar ? 'سلّم' : 'Submit';
  document.getElementById('sc-no').onclick = () => d.close();
  document.getElementById('sc-yes').onclick = () => { d.close(); submitExam(); };
  d.showModal();
}
