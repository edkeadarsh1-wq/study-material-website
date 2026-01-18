// Section Navigation
function showSection(sectionId) {
    document.querySelectorAll('.section').forEach(section => section.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
}

// Class and Subject Selection
let selectedClass = null;
let selectedSubject = null;

function selectClass(cls) {
    selectedClass = cls;
    localStorage.setItem('selectedClass', cls);
    updateMaterials();
    updateQuiz();
    showSection('subjects');
}

function selectSubject(sub) {
    selectedSubject = sub;
    localStorage.setItem('selectedSubject', sub);
    updateMaterials();
    updateQuiz();
    showSection('materials');
}

// Load from localStorage on page load
window.onload = function() {
    selectedClass = localStorage.getItem('selectedClass');
    selectedSubject = localStorage.getItem('selectedSubject');
    updateMaterials();
    updateQuiz();
};

// Update Materials
function updateMaterials() {
    const content = document.getElementById('materials-content');
    if (!selectedClass || !selectedSubject) {
        content.innerHTML = '<p>Select a class and subject to view materials.</p>';
        return;
    }
    content.innerHTML = `
        <h3>${selectedSubject} for Class ${selectedClass}</h3>
        <p><strong>Notes:</strong> <a href="#" download>Download PDF Notes</a></p>
        <p><strong>Video:</strong> <iframe width="560" height="315" src="https://www.youtube.com/embed/dQw4w9WgXcQ" frameborder="0" allowfullscreen></iframe></p>
        <p><strong>Additional PDF:</strong> <a href="#" download>Download Extra Resources</a></p>
    `;
}

// Update Quiz
function updateQuiz() {
    const content = document.getElementById('quiz-content');
    if (!selectedClass || !selectedSubject) {
        content.innerHTML = '<p>Select a class and subject to view quizzes.</p>';
        return;
    }
    content.innerHTML = `
        <h3>${selectedSubject} Quiz for Class ${selectedClass}</h3>
        <div class="quiz-question">
            <p>Question 1: What is 2 + 2?</p>
            <div class="quiz-options">
                <label><input type="radio" name="q1" value="3"> 3</label>
                <label><input type="radio" name="q1" value="4"> 4</label>
                <label><input type="radio" name="q1" value="5"> 5</label>
            </div>
        </div>
        <div class="quiz-question">
            <p>Question 2: What is the capital of France?</p>
            <div class="quiz-options">
                <label><input type="radio" name="q2" value="London"> London</label>
                <label><input type="radio" name="q2" value="Paris"> Paris</label>
                <label><input type="radio" name="q2" value="Berlin"> Berlin</label>
            </div>
        </div>
        <button onclick="checkQuiz()">Submit Quiz</button>
        <div id="quiz-result"></div>
    `;
}

function checkQuiz() {
    let score = 0;
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');
    if (q1 && q1.value === '4') score++;
    if (q2 && q2.value === 'Paris') score++;
    document.getElementById('quiz-result').innerHTML = `<p>Your score: ${score}/2</p>`;
}

// Contact Form
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    console.log('Form submitted:', { name, email, message });
    alert('Thank you for contacting us!');
    this.reset();
});