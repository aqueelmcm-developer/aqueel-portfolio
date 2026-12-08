import { InsightsListInteractive } from './InsightsListInteractive';

export function InsightsView() {
  return (
    <article className="panel-article" aria-label="Engineering Insights">
      <header>
        <h2 className="h2 article-title">Insights</h2>
      </header>

      <section aria-label="Engineering notes and articles">
        <InsightsListInteractive />
      </section>
    </article>
  );
}
