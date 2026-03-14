import { buildMetadata, getBreadcrumbSchema, getCourseSchema, getFAQSchema } from "@/utils/seoConfig";
import CourseLayout from "@/components/courses/CourseLayout";
import { courses, faqVedicMath } from "@/lib/data";

export const metadata = buildMetadata("vedicMath");

export default function VedicMathPage() {
  const course = courses.find((c) => c.id === "vedic-math");

  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Courses", url: "/courses" },
    { name: "Vedic Math", url: "/courses/vedic-math" },
  ]);

  const courseSchema = getCourseSchema({
    name: course.fullName,
    description: course.description,
    url: course.url,
    ageGroup: course.ageGroup,
  });

  const faqSchema = getFAQSchema(faqVedicMath);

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
      <CourseLayout course={course} faqs={faqVedicMath} />
    </>
  );
}
