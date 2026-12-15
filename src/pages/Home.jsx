import Hero from "../components/Hero";
import CourseList from "../components/CourseList";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";

// Sample course data
const courses = [
  {
    id: 1,
    icon: "💬",
    title: "Effective Communication",
    description:
      "Develop communication skills for better workplace collaboration.",
    duration: "2 Hours",
    badge: "Required",
  },
  {
    id: 2,
    icon: "⏰",
    title: "Time Management",
    description:
      "Learn how to manage priorities and improve productivity.",
    duration: "1.5 Hours",
    badge: "Required",
  },
  {
    id: 3,
    icon: "🤝",
    title: "Teamwork & Collaboration",
    description:
      "Build stronger teamwork and collaboration skills.",
    duration: "2 Hours",
    badge: "Required",
  },
];

// Feature data
const features = [
  {
    icon: "🎯",
    title: "Structured Learning",
    description:
      "Follow organized learning paths designed for professional development.",
  },
  {
    icon: "📚",
    title: "Flexible Learning",
    description:
      "Access learning materials and improve your skills at your own pace.",
  },
  {
    icon: "📈",
    title: "Track Your Progress",
    description:
      "Monitor your learning progress and stay motivated.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero
        label="Corporate Training Platform"
        title="Upgrade Your Skills, Build a Stronger Future"
        description="Develop your professional skills through structured training programs designed to support your career growth."
        image="assets/images/hero-learning.png"
      />

      {/* Required Courses */}
      <CourseList
        title="Required Courses"
        subtitle="Explore our recommended training programs."
        courses={courses}
      />

      {/* Platform Features */}
      <section className="bg-brand-50">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-brand-900">
              Why Choose SkillHub?
            </h2>

            <p className="mt-2 text-slate-600">
              Everything you need to support your learning journey.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                {...feature}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer
        brand="SkillHub"
        tagline="Employee Learning Portal - Learn, Grow, and Succeed."
      />
    </>
  );
}