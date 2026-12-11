import { aboutContent } from "../data/about";
import { contactContent } from "../data/contact";
import { heroContent } from "../data/hero";
import { projects } from "../data/projects";
import { uiText } from "../data/ui";
import type { Language, SiteContent } from "../types";

function buildContent(lang: Language): SiteContent {
  return {
    ...uiText[lang],
    hero: heroContent[lang],
    projects: projects[lang],
    about: aboutContent[lang],
    contact: contactContent[lang],
  };
}

export const translations: Record<Language, SiteContent> = {
  en: buildContent("en"),
  id: buildContent("id"),
};
