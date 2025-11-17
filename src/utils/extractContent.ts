/**
 * Extract readable content from HTML string
 * @param html - HTML string to extract content from
 * @returns Extracted text content
 */
export function extractContent(html: string): string {
  // Create a temporary DOM element to parse HTML
  const parser = new DOMParser();
  const doc = parser.parseFromString(html, 'text/html');
  
  // Remove unwanted elements
  const unwantedSelectors = [
    'script', 'style', 'nav', 'footer', 'header', 
    'aside', 'noscript', 'svg', 'img', 'video', 'audio'
  ];
  
  unwantedSelectors.forEach(selector => {
    const elements = doc.querySelectorAll(selector);
    elements.forEach(el => el.remove());
  });
  
  // Extract text from main content areas
  const contentSelectors = [
    'main', 'article', '[role="main"]', 
    'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    '.content', '#content', '.post', '.entry'
  ];
  
  let content = '';
  
  // Try to find main content areas first
  for (const selector of contentSelectors.slice(0, 3)) {
    const elements = doc.querySelectorAll(selector);
    elements.forEach(el => {
      content += el.textContent?.trim() + ' ';
    });
  }
  
  // If no main content found, extract from paragraphs and headings
  if (content.trim().length === 0) {
    for (const selector of contentSelectors.slice(3)) {
      const elements = doc.querySelectorAll(selector);
      elements.forEach(el => {
        const text = el.textContent?.trim();
        if (text && text.length > 20) { // Only include substantial text
          content += text + ' ';
        }
      });
    }
  }
  
  // Clean up the content
  content = content
    .replace(/\s+/g, ' ') // Replace multiple spaces with single space
    .replace(/\n+/g, ' ') // Replace newlines with spaces
    .trim();
  
  // Return fallback if not enough content
  if (content.length < 50) {
    return 'Not enough readable content.';
  }
  
  return content;
}

/**
 * Check if a URL is suspicious based on heuristics
 * @param url - URL to check
 * @param content - Content of the page
 * @returns Object with safety status and confidence score
 */
export function checkSafety(url: string, content: string): { 
  status: 'safe' | 'suspicious' | 'unreachable'; 
  confidence: number 
} {
  let suspiciousPoints = 0;
  let safePoints = 0;
  
  // Check URL for suspicious patterns
  const suspiciousPatterns = [
    /win/i, /free/i, /claim/i, /reward/i, /credit card/i,
    /\d{5,}/, // Many consecutive digits
    /[a-z]{20,}/, // Very long sequences of letters
    /[^a-zA-Z0-9\-\.\/:]/g // Unusual characters
  ];
  
  // Check for suspicious URL patterns
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(url)) {
      suspiciousPoints += 2;
    }
  }
  
  // Check for suspicious content patterns
  for (const pattern of suspiciousPatterns) {
    if (pattern.test(content)) {
      suspiciousPoints += 1;
    }
  }
  
  // Check for safe indicators
  const safeIndicators = [
    /\.gov/, /\.edu/, /\.org/,
    /wikipedia/, /github/, /stackoverflow/
  ];
  
  for (const indicator of safeIndicators) {
    if (indicator.test(url)) {
      safePoints += 3;
    }
  }
  
  // Calculate confidence score
  let confidence = 50; // Neutral starting point
  
  if (suspiciousPoints > 0) {
    confidence -= suspiciousPoints * 10;
  }
  
  if (safePoints > 0) {
    confidence += safePoints * 10;
  }
  
  // Ensure confidence is between 1 and 100
  confidence = Math.max(1, Math.min(100, confidence));
  
  // Determine status based on confidence
  let status: 'safe' | 'suspicious' | 'unreachable' = 'safe';
  if (confidence < 30) {
    status = 'suspicious';
  }
  
  return { status, confidence };
}