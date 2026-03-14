import { buildMetadata, getBreadcrumbSchema, getCourseSchema, getFAQSchema } from "@/utils/seoConfig";
import CourseLayout from "@/components/courses/CourseLayout";
import { courses, faqRubik } from "@/lib/data";

export const metadata = buildMetadata("rubikCube");

export default function RubikCubePage() {
  const course = courses.find((c) => c.id === "rubik-cube");

  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Courses", url: "/courses" },
    { name: "Rubik Cube", url: "/courses/rubik-cube" },
  ]);

  const courseSchema = getCourseSchema({
    name: course.fullName,
    description: course.description,
    url: course.url,
    ageGroup: course.ageGroup,
  });

  const faqSchema = getFAQSchema(faqRubik);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CourseLayout course={course} faqs={faqRubik} />
    </>
  );
}
