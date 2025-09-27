const HomePage = () => {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-bold text-purple-700 mb-6">
        Welcome to CourseReview 📘
      </h2>
      <p className="text-gray-600 max-w-2xl mx-auto mb-8">
        Discover honest feedback from students about different courses and
        professors. Make smarter choices for your academic journey.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-6">
        <img
          src="lali1"
          alt="Students studying"
          className="w-72 h-48 object-cover rounded-lg shadow-lg"
        />
        <img
          src="lali2"
          alt="Classroom"
          className="w-72 h-48 object-cover rounded-lg shadow-lg"
        />
      </div>
    </section>
  );
};

export default HomePage;
