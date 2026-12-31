
const params = new URLSearchParams(location.search);

const courseId = params.get("course");
const lessonId = params.get("lesson");

const course = courses.find(item => item.id === courseId);

const lessonIndex = course
  ? course.lessons.findIndex(
      item => String(item.id) === String(lessonId)
    )
  : -1;

const lesson = course && lessonIndex >= 0
  ? course.lessons[lessonIndex]
  : null;

const titleElement = document.getElementById("lessonTitle");
const courseElement = document.getElementById("courseName");
const bodyElement = document.getElementById("lessonBody");
const backLink = document.getElementById("backToLessons");

const previousButton = document.getElementById("previousLesson");
const nextButton = document.getElementById("nextLesson");

const previousTitle = document.getElementById("previousTitle");
const nextTitle = document.getElementById("nextTitle");

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

function lessonUrl(item) {
  return `lesson.html?course=${encodeURIComponent(course.id)}&lesson=${encodeURIComponent(item.id)}`;
}

if (course && lesson) {

  document.title =
    lesson.title + " | নূরানী তরীকায়ে তালীম";

  titleElement.textContent = lesson.title;
  courseElement.textContent =
    `${course.title} • পাঠ ${String(lessonIndex + 1).padStart(2, "0")}`;

  const content = document.createElement("div");

  content.className =
    lesson.type === "arabic"
      ? "lesson-arabic"
      : "lesson-bangla";

  content.textContent =
    lesson.content || "এই পাঠের বিষয়বস্তু এখনো যুক্ত করা হয়নি।";

  bodyElement.appendChild(content);

  // পাঠের তালিকায় ফিরে যাওয়া
  backLink.href =
    `index.html?course=${encodeURIComponent(course.id)}`;

  // আগের পাঠ
  if (lessonIndex > 0) {
    const previous = course.lessons[lessonIndex - 1];

    previousButton.href = lessonUrl(previous);
    previousTitle.textContent = previous.title;
  } else {
    previousButton.classList.add("disabled");
    previousButton.removeAttribute("href");
    previousTitle.textContent = "এটাই প্রথম পাঠ";
  }

  // পরের পাঠ
  if (lessonIndex < course.lessons.length - 1) {
    const next = course.lessons[lessonIndex + 1];

    nextButton.href = lessonUrl(next);
    nextTitle.textContent = next.title;
  } else {
    nextButton.classList.add("disabled");
    nextButton.removeAttribute("href");
    nextTitle.textContent = "এটাই শেষ পাঠ";
  }

} else {

  document.title = "পাঠ পাওয়া যায়নি";

  titleElement.textContent = "পাঠ পাওয়া যায়নি";
  courseElement.textContent = "দুঃখিত";

  bodyElement.textContent =
    "এই পাঠটি খুঁজে পাওয়া যায়নি। অনুগ্রহ করে পাঠের তালিকায় ফিরে যাও।";

  backLink.href = "index.html";

  document.getElementById("lessonNavigation").hidden = true;
}
