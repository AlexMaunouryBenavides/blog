export async function GET() {
  const allArticles = await import.meta.glob('../content/personnages/*.md', { eager: true });

  const articles = Object.values(allArticles).map((article: any) => ({
    id: article.frontmatter.id,
    title: article.frontmatter.title,
    date: article.frontmatter.date,
    continent: article.frontmatter.continent,
    religion: article.frontmatter.religion,
    keywords: article.frontmatter.keywords,
    cover: article.frontmatter.cover,
    summary: article.frontmatter.summary,
  }));

  return new Response(JSON.stringify(articles), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}
