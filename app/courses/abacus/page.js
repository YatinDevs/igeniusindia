import { buildMetadata, getBreadcrumbSchema, getCourseSchema, getFAQSchema } from "@/utils/seoConfig";
import CourseLayout from "@/components/courses/CourseLayout";
import { courses, faqAbacus } from "@/lib/data";

export const metadata = buildMetadata("abacus");

export default function AbacusPage() {
  const course = courses.find((c) => c.id === "abacus");

  const breadcrumb = getBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Courses", url: "/courses" },
    { name: "Abacus", url: "/courses/abacus" },
  ]);

  const courseSchema = getCourseSchema({
    name: course.fullName,
    description: course.description,
    url: course.url,
    ageGroup: course.ageGroup,
  });

  const faqSchema = getFAQSchema(faqAbacus);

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
      <CourseLayout course={course} faqs={faqAbacus} />
    </>
  );
}
