export interface ContentItem {
  date: string;
  pdf: string;
  permalink: string;
  summary: string;
  title: string;
}

export type ContentSection = 'noticias' | 'toma-y-lee';

export const initialContent: Record<ContentSection, ContentItem[]>;
export default initialContent;
