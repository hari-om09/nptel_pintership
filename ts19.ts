/**
 * Case Study: IoC Containers & Advanced Dependency Management
 * Lesson: Inversion of Control using TypeDI
 * Description: Demonstrates automatic dependency injection
 * for a scalable news aggregator system.
 */

import "reflect-metadata";
import { Service, Inject, Container } from "typedi";

/* ---------- DEPENDENCY CONTRACT ---------- */
// Common interface for all news sources
interface NewsSource {
  fetchArticles(): Promise<string[]>;
}

/* ---------- CONCRETE IMPLEMENTATIONS ---------- */
// RSS-based news source
@Service()
class RSSFeedSource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["RSS: Headline 1", "RSS: Headline 2"];
  }
}

// API-based news source
@Service()
class APISource implements NewsSource {
  async fetchArticles(): Promise<string[]> {
    return ["API: Breaking News A", "API: Breaking News B"];
  }
}

/* ---------- CORE BUSINESS LOGIC ---------- */
// Aggregator depends on abstraction, not implementation
@Service()
class NewsAggregator {
  constructor(
    @Inject(() => RSSFeedSource) private source: NewsSource // injected by container
  ) {}

  async showNews(): Promise<void> {
    const articles = await this.source.fetchArticles();
    articles.forEach(a => console.log(a));
  }
}

/* ---------- EXECUTION ---------- */
// Default injection (RSSFeedSource)
const aggregator = Container.get(NewsAggregator);
aggregator.showNews();

/* ---------- SWAPPING IMPLEMENTATION ---------- */
// Swap RSS with API source without changing NewsAggregator
Container.set("NewsSource", new APISource());

const apiAggregator = Container.get(NewsAggregator);
apiAggregator.showNews();

