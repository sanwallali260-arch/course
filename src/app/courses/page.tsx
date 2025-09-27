const CoursesPage = () => {
  const courses = [
    {
      name: "Introduction to Artificial Intelligence",
      professor: "Dr. Smith",
      rating: 4.5,
      review: "Great course with hands-on projects!",
    },
    {
      name: "Web Development Fundamentals",
      professor: "Prof. Lee",
      rating: 4.2,
      review: "Very practical, covers modern tools.",
    },
    {
      name: "Data Structures & Algorithms",
      professor: "Dr. Johnson",
      rating: 4.8,
      review: "Challenging but worth it for coding interviews.",
    },
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-purple-700 mb-6 text-center">
        Course Reviews
      </h2>
      <ul className="space-y-6">
        {courses.map((course, index) => (
          <li key={index} className="p-4 border rounded-lg shadow">
            <h3 className="text-xl font-semibold">{course.name}</h3>
            <p className="text-gray-600">Professor: {course.professor}</p>
            <p className="text-yellow-600 font-semibold">
              ⭐ {course.rating.toFixed(1)} / 5
            </p>
            <p className="text-gray-700 mt-2 italic">"{course.review}"</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CoursesPage;
