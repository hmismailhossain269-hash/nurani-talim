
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

  // বাংলা ও আরবি লেখা
  if (lesson.content) {
    const content = document.createElement("div");
    content.className =
      lesson.type === "arabic"
        ? "lesson-arabic"
        : "lesson-bangla";

    content.textContent = lesson.content;
    lessonBody.appendChild(content);
  }

  // PDF বই ও নোট
  if (lesson.pdf) {
    const pdfLink = document.createElement("a");
    pdfLink.href = lesson.pdf;
    pdfLink.target = "_blank";
    pdfLink.rel = "noopener noreferrer";
    pdfLink.textContent = "📄 PDF বই / নোট খুলুন";
    pdfLink.className = "pdf-link";
    lessonBody.appendChild(pdfLink);
  }

  // অডিও পাঠ
  if (lesson.audio) {
    const audioBox = document.createElement("div");
    audioBox.className = "lesson-audio";

    const heading = document.createElement("h3");
    heading.textContent = "অডিও পাঠ";

    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.src = lesson.audio;

    audioBox.append(heading, audio);
    lessonBody.appendChild(audioBox);
  }

  if (!lesson.content && !lesson.pdf && !lesson.audio) {
    const message = document.createElement("p");
    message.textContent = "এই পাঠের বিষয়বস্তু এখনো যুক্ত করা হয়নি।";
    lessonBody.appendChild(message);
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
