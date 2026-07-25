/** Request/response shapes for the subset of Exa's /search endpoint this app uses. */

export interface ExaHighlightsOptions {
  query?: string;
  numSentences?: number;
  highlightsPerUrl?: number;
}

export interface ExaSummaryOptions {
  query?: string;
}

export interface ExaContentsOptions {
  highlights?: boolean | ExaHighlightsOptions;
  summary?: boolean | ExaSummaryOptions;
}

export interface ExaSearchRequest {
  query: string;
  type?: "auto" | "fast" | "deep";
  numResults?: number;
  includeDomains?: string[];
  excludeDomains?: string[];
  startPublishedDate?: string;
  endPublishedDate?: string;
  contents?: ExaContentsOptions;
}

export interface ExaSearchResultItem {
  id: string;
  title: string | null;
  url: string;
  publishedDate: string | null;
  author: string | null;
  favicon?: string;
  image?: string;
  highlights?: string[];
  highlightScores?: number[];
  summary?: string;
  text?: string;
}

export interface ExaSearchResponse {
  requestId?: string;
  autopromptString?: string;
  results: ExaSearchResultItem[];
}

export class ExaApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly retryable: boolean = false
  ) {
    super(message);
    this.name = "ExaApiError";
  }
}
