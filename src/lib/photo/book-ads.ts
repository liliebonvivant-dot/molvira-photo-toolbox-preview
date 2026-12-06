import menteMilionariaCover from '@/assets/books/mente-milionaria.webp.asset.json';
import lesPotinsCover from '@/assets/books/les-potins.webp.asset.json';
import theRosesWeKeepCover from '@/assets/books/the-roses-we-keep.webp.asset.json';
import asRosasQueGuardamosCover from '@/assets/books/as-rosas-que-guardamos.webp.asset.json';
import type { Language } from './content';

export const bookAdCopy = {
  en: { label: 'Advertisement', view: 'View on Amazon', pause: 'Pause advertisement', resume: 'Resume advertisement', cover: 'Cover of' },
  pt: { label: 'Publicidade', view: 'Ver na Amazon', pause: 'Pausar publicidade', resume: 'Retomar publicidade', cover: 'Capa de' },
  es: { label: 'Publicidad', view: 'Ver en Amazon', pause: 'Pausar publicidad', resume: 'Reanudar publicidad', cover: 'Portada de' },
} as const;

export const books = [
  {
    id: 'mente-milionaria',
    language: 'pt',
    title: 'MENTE MILIONÁRIA: 20 Passos Para Pensar Grande, Agir Diferente e Construir Seu Futuro',
    author: 'Elson Namuk Larey II',
    url: 'https://www.amazon.com.br/dp/B0HSJ852QS',
    cover: menteMilionariaCover.url,
    descriptions: {
      pt: '20 passos sobre disciplina, escolhas e planejamento do futuro, com um desafio prático de 30 dias.',
      en: '20 steps on discipline, choices and planning for your future, with a practical 30-day challenge.',
      es: '20 pasos sobre disciplina, decisiones y planificación del futuro, con un reto práctico de 30 días.',
    },
  },
  {
    id: 'les-potins',
    language: 'pt',
    title: 'LES POTINS: Entre Champanhe, Coroas e Escândalos',
    author: 'Arthur B C da Silveira',
    url: 'https://a.co/d/0cwCLDPQ',
    cover: lesPotinsCover.url,
    descriptions: {
      pt: 'Um romance de época sobre segredos aristocráticos, intrigas palacianas e ambição na Valdorie ficcional do século XVIII.',
      en: 'A historical romance of aristocratic secrets, palace intrigue and ambition in fictional 18th-century Valdorie.',
      es: 'Una novela histórica de secretos aristocráticos, intrigas palaciegas y ambición en la Valdorie ficticia del siglo XVIII.',
    },
  },
  {
    id: 'the-roses-we-keep',
    language: 'en',
    title: 'The Roses We Keep: A Novel of Love, Time, and All That We Can Never Forget',
    author: 'Arthur B C da Silveira',
    url: 'https://a.co/d/09axVAK6',
    cover: theRosesWeKeepCover.url,
    descriptions: {
      pt: 'Um romance histórico ambientado na Toscana sobre amor proibido, segredos de família e lembranças que atravessam o tempo.',
      en: 'A historical romance set in Tuscany about forbidden love, family secrets and memories that endure through time.',
      es: 'Una novela histórica ambientada en la Toscana sobre amor prohibido, secretos familiares y recuerdos que perduran.',
    },
  },
  {
    id: 'as-rosas-que-guardamos',
    language: 'pt',
    title: 'As Rosas que Guardamos: Um romance sobre o amor, o tempo e aquilo que jamais conseguimos esquecer',
    author: 'Arthur B C da Silveira',
    url: 'https://a.co/d/0iAtbUXG',
    cover: asRosasQueGuardamosCover.url,
    descriptions: {
      pt: 'O amor de Isabella e Emanuel atravessa diferenças sociais e décadas de promessas, cartas e lembranças na Itália.',
      en: 'Isabella and Emanuel’s love crosses social divides and decades of promises, letters and memories in Italy.',
      es: 'El amor de Isabella y Emanuel atraviesa diferencias sociales y décadas de promesas, cartas y recuerdos en Italia.',
    },
  },
] as const;

export function bookDescription(book: (typeof books)[number], lang: Language) {
  return book.descriptions[lang];
}

/** Books written in the page language; Spanish pages fall back to the English title. */
export function booksFor(lang: Language) {
  const wanted = lang === 'es' ? 'en' : lang;
  return books.filter(book => book.language === wanted);
}
