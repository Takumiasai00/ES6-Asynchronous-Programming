// Fetch data from student.json
fetch("student.json")
  .then(response => response.json())
  .then(data => {
    displayStudents(data.students);
    displayCourses(data.courses);
    displayInstructors(data.instructors);
  })
  .catch(error => console.error("Error loading JSON:", error));

// Display students
function displayStudents(students) {
  const list = document.getElementById("student-list");
  students.forEach(student => {
    const li = document.createElement("li");
    li.textContent = `${student.name} (Age: ${student.age}) - ${student.course}`;
    list.appendChild(li);
  });
}

// Display courses
function displayCourses(courses) {
  const list = document.getElementById("course-list");
  courses.forEach(course => {
    const li = document.createElement("li");
    li.textContent = `${course.title}: ${course.description}`;
    list.appendChild(li);
  });
}

// Display instructors
function displayInstructors(instructors) {
  const list = document.getElementById("instructor-list");
  instructors.forEach(instructor => {
    const li = document.createElement("li");
    li.textContent = `${instructor.name} - ${instructor.subject}`;
    list.appendChild(li);
  });
}
