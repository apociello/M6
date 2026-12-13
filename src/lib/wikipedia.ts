import { CELEBRITIES } from './celebrities';

export type Celebrity = {
  slug: string;
  name: string;
  description: string;
  imageUrl: string | null;
  views: number;
};

// A celebrity plus the extra data shown on their own page
export type CelebrityDetails = Celebrity & {
  bio: string;
  wikipediaUrl: string;
};

const API_URL = 'https://en.wikipedia.org/w/api.php';
// Wikipedia asks API clients to identify themselves
const USER_AGENT = 'WikiFame/1.0 (university project)';
const VIEWS_DAYS = 30;
const IMAGE_WIDTH = 600;
const BIO_SENTENCES = 3;
// Wikipedia counts page views once a day, so refreshing more often is pointless
const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

// Daily views by date. The most recent day is null until Wikipedia counts it.
type PageViews = Record<string, number | null>;

type WikiPage = {
  title: string;
  missing?: boolean;
  description?: string;
  thumbnail?: { source: string };
  pageviews?: PageViews;
  extract?: string;
  fullurl?: string;
};

type WikiResponse = {
  query: { pages: WikiPage[] };
};

export function sumViews(pageViews: PageViews = {}): number {
  return Object.values(pageViews).reduce<number>(
    (total, views) => total + (views ?? 0),
    0,
  );
}

// Every request to the API shares the same base parameters, headers and cache
async function queryWikipedia(params: Record<string, string>): Promise<WikiPage[]> {
  const searchParams = new URLSearchParams({
    action: 'query',
    format: 'json',
    formatversion: '2',
    ...params,
  });

  const response = await fetch(`${API_URL}?${searchParams}`, {
    headers: { 'User-Agent': USER_AGENT },
    next: { revalidate: ONE_DAY_IN_SECONDS },
  });

  if (!response.ok) {
    throw new Error(`Wikipedia responded with ${response.status}`);
  }

  const data: WikiResponse = await response.json();
  return data.query.pages;
}

// All celebrities in a single request: one request per person gets rate-limited
export async function getCelebrities(): Promise<Celebrity[]> {
  const pages = await queryWikipedia({
    prop: 'pageviews|pageimages|description',
    pvipdays: String(VIEWS_DAYS),
    piprop: 'thumbnail',
    pithumbsize: String(IMAGE_WIDTH),
    pilimit: 'max',
    titles: CELEBRITIES.map((celebrity) => celebrity.title).join('|'),
  });

  const pagesByTitle = new Map(pages.map((page) => [page.title, page]));

  return CELEBRITIES.map(({ slug, title }) => {
    const page = pagesByTitle.get(title);

    if (!page || page.missing) {
      throw new Error(`Wikipedia has no article called "${title}"`);
    }

    return {
      slug,
      name: page.title,
      description: page.description ?? '',
      imageUrl: page.thumbnail?.source ?? null,
      views: sumViews(page.pageviews),
    };
  });
}

// Returns null when the slug isn't one of our celebrities, so the page can show a 404
export async function getCelebrity(slug: string): Promise<CelebrityDetails | null> {
  const celebrities = await getCelebrities();
  const celebrity = celebrities.find((item) => item.slug === slug);

  if (!celebrity) {
    return null;
  }

  const [page] = await queryWikipedia({
    prop: 'extracts|info',
    exintro: '1',
    explaintext: '1',
    exsentences: String(BIO_SENTENCES),
    inprop: 'url',
    titles: celebrity.name,
  });

  return {
    ...celebrity,
    bio: page.extract ?? '',
    wikipediaUrl: page.fullurl ?? '',
  };
}
