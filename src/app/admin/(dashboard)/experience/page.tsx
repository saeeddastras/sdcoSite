import { getExperiences, getAllTestimonialsAdmin } from "@/services/experience.service";
import { ExperienceTestimonialsManager } from "@/components/admin/ExperienceTestimonialsManager";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  const [experiences, testimonials] = await Promise.all([
    getExperiences(),
    getAllTestimonialsAdmin(),
  ]);

  return (
    <ExperienceTestimonialsManager
      initialExperiences={experiences}
      initialTestimonials={testimonials}
    />
  );
}
