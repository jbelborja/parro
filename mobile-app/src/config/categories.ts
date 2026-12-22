export interface Category {
  id: string;
  label: string;
  description: string;
  icon: string;
  topic: string;
}

export const categories: Category[] = [
  { id: 'toma-y-lee', label: 'Toma y Lee', description: 'Evangelio del domingo', icon: '📖', topic: 'toma-y-lee' },
  { id: 'noticias', label: 'Noticias', description: 'Avisos y noticias de la parroquia', icon: '📰', topic: 'noticias' },
];
