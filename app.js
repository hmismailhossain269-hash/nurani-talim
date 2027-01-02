
const courseGrid = document.getElementById("courseGrid");
const homePage = document.getElementById("homePage");
const readingPage = document.getElementById("readingPage");

const lessonHeading = document.getElementById("lessonHeading");
const lessonDescription = document.getElementById("lessonDescription");
const lessonList = document.getElementById("lessonList");

const backToHome = document.getElementById("backToHome");
const homeLink = document.getElementById("homeLink");
const navHome = document.getElementById("navHome");
const navCourses = document.getElementById("navCourses");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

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
      location.href = `index.html?course=${encodeURIComponent(course.id)}`;
    });

    courseGrid.appendChild(card);
  });
}

// একটি বিভাগের পাঠের তালিকা
function showLessons(course) {
  lessonHeading.textContent = course.title;
  lessonDescription.textContent =
    course.description || "নিচের তালিকা থেকে পাঠ নির্বাচন করুন।";

  lessonList.replaceChildren();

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
      location.href =
        `lesson.html?course=${encodeURIComponent(course.id)}&lesson=${encodeURIComponent(lesson.id)}`;
    });

    lessonList.appendChild(button);
  });

  homePage.hidden = true;
  readingPage.hidden = false;
  window.scrollTo(0, 0);
}

// হোম পেজে ফেরা
function goHome() {
  location.href = "index.html";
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

homeLink.addEventListener("click", event => {
  event.preventDefault();
  goHome();
});

navHome.addEventListener("click", event => {
  event.preventDefault();
  goHome();
});

navCourses.addEventListener("click", event => {
  event.preventDefault();
  goHome();
});

backToHome.addEventListener("click", goHome);

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

// শুরুতে বিভাগ অথবা নির্বাচিত বিভাগের পাঠ দেখানো
showCourses();

const params = new URLSearchParams(location.search);
const courseId = params.get("course");

if (courseId) {
  const selectedCourse = courses.find(course => course.id === courseId);

  if (selectedCourse) {
    showLessons(selectedCourse);
  }
}


/* সব পেইজে মোবাইল মেনু চালু */
const sharedMenuToggle = document.getElementById("menuToggle");
const sharedNavMenu = document.getElementById("navMenu");

if (sharedMenuToggle && sharedNavMenu) {
  sharedMenuToggle.addEventListener("click", () => {
    const isOpen = sharedNavMenu.classList.toggle("open");
    sharedMenuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  sharedNavMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      sharedNavMenu.classList.remove("open");
      sharedMenuToggle.setAttribute("aria-expanded", "false");
    });
  });
}


