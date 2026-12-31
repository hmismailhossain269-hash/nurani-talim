

// সকল বিভাগের কেন্দ্রীয় তালিকা
const courseRegistry = [
  {
    id: "arabic",
    title: "আরবি তরীকায়ে তালীম",
    description: "আরবি পাঠদান পদ্ধতি ও অনুশীলন",
    file: "courses/arabic.js"
  },
  {
    id: "bangla",
    title: "বাংলা তরীকায়ে তালীম",
    description: "বাংলা পাঠদান পদ্ধতি ও অনুশীলন",
    file: "courses/bangla.js"
  },
  {
    id: "english",
    title: "ইংরেজি তরীকায়ে তালীম",
    description: "ইংরেজি পাঠদান পদ্ধতি ও অনুশীলন",
    file: "courses/english.js"
  }
];

// পাঠ লোড করার ব্যবস্থা
window.courseLessons = {};

function loadCourseLessons(courseId) {
  const course = courseRegistry.find(
    item => item.id === courseId
  );

  if (!course) {
    return Promise.reject(
      new Error("বিভাগ পাওয়া যায়নি")
    );
  }

  if (window.courseLessons[courseId]) {
    return Promise.resolve(
      window.courseLessons[courseId]
    );
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");

    script.src = course.file;

    script.onload = () => {
      const lessons = window.courseLessons[courseId];

      if (lessons) {
        resolve(lessons);
      } else {
        reject(new Error("পাঠের তথ্য পাওয়া যায়নি"));
      }
    };

    script.onerror = () => {
      reject(new Error("পাঠের ফাইল লোড হয়নি"));
    };

    document.head.appendChild(script);
  });
}
