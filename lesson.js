
const params = new URLSearchParams(location.search);

const courseId = params.get("course");
const lessonId = params.get("lesson");

const course = courses.find(item => item.id === courseId);

const lesson = course?.lessons.find(
  item => String(item.id) === String(lessonId)
);

const titleElement = document.getElementById("lessonTitle");
const courseElement = document.getElementById("courseName");
const bodyElement = document.getElementById("lessonBody");
const backLink = document.getElementById("backToLessons");

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

if (course && lesson) {
  document.title = lesson.title + " | নূরানী তরীকায়ে তালীম";

  titleElement.textContent = lesson.title;
  courseElement.textContent = course.title;

  const content = document.createElement("div");

  content.className =
    lesson.type === "arabic"
      ? "lesson-arabic"
      : "lesson-bangla";

  content.textContent =
    lesson.content || "এই পাঠের বিষয়বস্তু এখনো যুক্ত করা হয়নি।";

  bodyElement.appendChild(content);

  backLink.href =
    `index.html?course=${encodeURIComponent(course.id)}`;

} else {
  titleElement.textContent = "পাঠ পাওয়া যায়নি";
  courseElement.textContent = "দুঃখিত";
  bodyElement.textContent =
    "এই পাঠটি খুঁজে পাওয়া যায়নি। অনুগ্রহ করে পাঠের তালিকায় ফিরে যাও।";
}
