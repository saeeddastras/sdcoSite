import { getHeroPortraitConfig } from "@/services/hero-portrait.service";
import { getSiteSettings } from "@/services/settings.service";
import { HeroPortraitManager } from "@/components/admin/HeroPortraitManager";

export const dynamic = "force-dynamic";

export default async function AdminPortraitPage() {
  const [config, settings] = await Promise.all([
    getHeroPortraitConfig(),
    getSiteSettings(),
  ]);

  return (
    <HeroPortraitManager
      initialConfig={config}
      brandName={settings.brandName}
      headline={settings.headline}
      heroBadge={settings.heroBadge}
    />
  );
}
