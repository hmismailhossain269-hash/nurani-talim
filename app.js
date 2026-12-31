
const courseGrid = document.getElementById("courseGrid");
const homePage = document.getElementById("homePage");
const readingPage = document.getElementById("readingPage");

const lessonHeading = document.getElementById("lessonHeading");
const lessonDescription = document.getElementById("lessonDescription");
const lessonList = document.getElementById("lessonList");
const lessonContent = document.getElementById("lessonContent");
const lessonTitle = document.getElementById("lessonTitle");
const lessonBody = document.getElementById("lessonBody");

const backToHome = document.getElementById("backToHome");
const homeLink = document.getElementById("homeLink");
const navHome = document.getElementById("navHome");
const navCourses = document.getElementById("navCourses");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

let currentCourse = null;
let currentLessonButton = null;

// বিভাগ দেখানো
function showCourses() {
  courseGrid.replaceChildren();

  courses.forEach((course, index) => {
    const card = document.createElement("button");
    card.className = "course-card";
    card.type = "button";

    const number = document.createElement("span");
    number.className = "course-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = course.title;

    const description = document.createElement("p");
    description.textContent = course.description || "";

    const action = document.createElement("span");
    action.className = "course-action";
    action.textContent = "পাঠসমূহ দেখুন →";

    card.append(number, title, description, action);

    card.addEventListener("click", () => {
      showLessons(course);
    });

    courseGrid.appendChild(card);
  });
}

// পাঠের তালিকা দেখানো
function showLessons(course) {
  currentCourse = course;
  currentLessonButton = null;

  lessonHeading.textContent = course.title;
  lessonDescription.textContent = course.description || "নিচের তালিকা থেকে পাঠ নির্বাচন করুন।";

  lessonList.replaceChildren();
  lessonContent.hidden = true;

  course.lessons.forEach((lesson, index) => {
    const button = document.createElement("button");
    button.className = "lesson-item";
    button.type = "button";

    const number = document.createElement("span");
    number.textContent = `পাঠ ${String(index + 1).padStart(2, "0")}`;

    const title = document.createElement("strong");
    title.textContent = lesson.title;

    button.append(number, title);

    button.addEventListener("click", () => {
      if (currentLessonButton) {
        currentLessonButton.classList.remove("active");
      }

      currentLessonButton = button;
      button.classList.add("active");

      showLesson(lesson);
    });

    lessonList.appendChild(button);
  });

  homePage.hidden = true;
  readingPage.hidden = false;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// একটি পাঠের বিস্তারিত দেখানো
function showLesson(lesson) {
  lessonTitle.textContent = lesson.title;
  lessonBody.replaceChildren();

  const content = document.createElement("div");

  content.className =
    lesson.type === "arabic"
      ? "lesson-arabic"
      : "lesson-bangla";

  content.textContent = lesson.content || "এই পাঠের বিষয়বস্তু এখনো যুক্ত করা হয়নি।";

  lessonBody.appendChild(content);

  lessonContent.hidden = false;

  lessonContent.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

// হোম পেজে ফিরে যাওয়া
function goHome() {
  readingPage.hidden = true;
  homePage.hidden = false;

  currentCourse = null;
  currentLessonButton = null;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// মোবাইল মেনু
menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

function closeMenu() {
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

homeLink.addEventListener("click", (event) => {
  event.preventDefault();
  goHome();
  closeMenu();
});

navHome.addEventListener("click", (event) => {
  event.preventDefault();
  goHome();
  closeMenu();
});

navCourses.addEventListener("click", (event) => {
  event.preventDefault();
  goHome();
  closeMenu();

  document.getElementById("courses").scrollIntoView({
    behavior: "smooth"
  });
});

backToHome.addEventListener("click", goHome);

// বর্তমান বছর
document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// শুরুতে বিভাগ দেখানো
showCourses();
