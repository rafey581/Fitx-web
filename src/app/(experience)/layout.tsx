import { AIChatbot } from "@/components/chatbot/ai-chatbot";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { studio } from "@/lib/fitx/knowledge";
import { env } from "@/lib/env";
import { gymJsonLd, jsonLd, websiteJsonLd } from "@/lib/fitx/seo";
import { getSiteSettings } from "@/lib/site/settings";

/** Shell for the full-screen 3D home film: no header/footer, just the film. */
export default async function ExperienceLayout({ children }: { children: React.ReactNode }) {
  const { general } = await getSiteSettings();
  return (
    <div className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd([gymJsonLd(env.APP_URL, general), websiteJsonLd(env.APP_URL)]) }}
      />
      {children}
      <WhatsAppButton number={general.whatsapp || studio.whatsapp} />
      <AIChatbot />
    </div>
  );
}
