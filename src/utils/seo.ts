/**
 * Updates the page title and meta description tags.
 * Each prerendered HTML file already carries the same values in the first HTML;
 * this keeps them in sync when the user moves between pages in the browser.
 */
export function setPageMeta(title: string, description: string): void {
  document.title = title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', description);
  }
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', title);
  }
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) {
    ogDesc.setAttribute('content', description);
  }
}
