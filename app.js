
/* ==================================
   NOORANI TARIQAYE TALIM
   Website Application
================================== */

// Elements
const courseGrid = document.getElementById("courseGrid");
const lessonsSection = document.getElementById("lessons");
const lessonHeading = document.getElementById("lessonHeading");
const lessonDescription = document.getElementById("lessonDescription");
const lessonList = document.getElementById("lessonList");
const lessonContent = document.getElementById("lessonContent");
const lessonTitle = document.getElementById("lessonTitle");
const lessonBody = document.getElementById("lessonBody");
const backToCourses = document.getElementById("backToCourses");


// Display all courses
function showCourses() {
  courseGrid.replaceChildren();

  courses.forEach(course => {
    const card = document.createElement("button");
    card.className = "course-card";
    card.type = "button";

    const number = document.createElement("span");
    number.textContent = String(
      courses.indexOf(course) + 1
    ).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = course.title;

    const description = document.createElement("p");
    description.textContent = course.description;

    card.append(number, title, description);

    card.addEventListener("click", () => {
      showLessons(course.id);
    });

    courseGrid.appendChild(card);
  });
}


// Display lessons of selected course
function showLessons(courseId) {
  const course = courses.find(item => item.id === courseId);

  if (!course) return;

  lessonHeading.textContent = course.title;
  lessonDescription.textContent = course.description;

  lessonList.replaceChildren();
  lessonContent.hidden = true;

  course.lessons.forEach((lesson, index) => {
    const button = document.createElement("button");
    button.className = "lesson-item";
    button.type = "button";

    const number = document.createElement("span");
    number.textContent = `পাঠ ${index + 1}`;

    const title = document.createElement("strong");
    title.textContent = lesson.title;

    button.append(number, title);

    button.addEventListener("click", () => {
      showLesson(lesson);
    });

    lessonList.appendChild(button);
  });

  document.getElementById("courses").hidden = true;
  lessonsSection.hidden = false;

  lessonsSection.scrollIntoView({ behavior: "smooth" });
}


// Display selected lesson

function showLesson(lesson) {
  lessonTitle.textContent = lesson.title;
  lessonBody.replaceChildren();

  if (lesson.content) {
    const content = document.createElement("div");
    content.className = lesson.type === "arabic"
      ? "lesson-arabic"
      : "lesson-bangla";

    content.textContent = lesson.content;
    lessonBody.appendChild(content);
  }

  lessonContent.hidden = false;
  lessonContent.scrollIntoView({ behavior: "smooth" });
}



// Back to course list
backToCourses.addEventListener("click", () => {
  lessonsSection.hidden = true;
  document.getElementById("courses").hidden = false;

  document.getElementById("courses").scrollIntoView({
    behavior: "smooth"
  });
});


// Start website
showCourses();
