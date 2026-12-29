export const IS_STAGING =
  (process.env.NEXT_PUBLIC_SITE_URL || "").includes("staging.hiverift.com") ||
  process.env.NEXT_PUBLIC_NOINDEX === "true";

export const STAGING_ROBOTS_META = {
  index: false,
  follow: false,
  noarchive: true,
  nosnippet: true,
  noimageindex: true,
  googleBot: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
  },
};

const GEO_PATTERN =
  /\b(?:delhi(?:\s+ncr)?|new\s+delhi|south\s+delhi|west\s+delhi|east\s+delhi|north\s+delhi|ncr|noida|greater\s+noida|gurgaon|gurugram|dwarka|cyber\s+city|golf\s+course(?:\s+road)?|sector\s*\d+|udyog\s+vihar|faridabad|ghaziabad|pan[\s-]?india|india|near\s+me)\b/i;

const LOCATION_STOP_WORDS = new Set([
  "in",
  "and",
  "the",
  "of",
  "for",
  "to",
  "up",
  "haryana",
  "road",
  "pan",
  "global",
  "greater",
  "new",
  "south",
  "north",
  "east",
  "west",
  "city",
  "sector",
]);

const TRAILING_DANGLING_WORDS =
  /\s+(?:and|or|for|with|to|of|in|on|at|by|the|a|an|from|as|into|&)$/i;

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function hasLocationOverlap(text: string, location?: string): boolean {
  const cleanText = normalizeWhitespace(text);
  if (!cleanText) return false;

  // If the text already carries a recognized geo/city modifier or "near me"
  if (GEO_PATTERN.test(cleanText)) {
    return true;
  }

  if (!location) {
    return false;
  }

  const cleanLocation = normalizeWhitespace(location);
  if (!cleanLocation) return false;

  const lowerText = cleanText.toLowerCase();
  const lowerLocation = cleanLocation.toLowerCase();

  if (lowerText.includes(lowerLocation)) {
    return true;
  }

  // Extract meaningful geo tokens from location (e.g. "Noida & Greater Noida, UP" -> ["noida"])
  const tokens = lowerLocation
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 3 && !LOCATION_STOP_WORDS.has(token));

  for (const token of tokens) {
    const tokenRegex = new RegExp(`\\b${escapeRegex(token)}\\b`, "i");
    if (tokenRegex.test(cleanText)) {
      return true;
    }
  }

  return false;
}

function shortenLocationForTitle(location: string): string {
  const clean = normalizeWhitespace(location);
  if (/^delhi\s+ncr\b/i.test(clean)) return "Delhi NCR";
  if (/^pan[\s-]?india\b/i.test(clean)) return "India";

  // Take the primary segment before separators like "&", "/", ",", "("
  const primary = clean.split(/\s*(?:&|\/|,|\()\s*/)[0]?.trim();
  return primary || clean;
}

function deduplicateDescriptionLocations(value: string): string {
  let result = normalizeWhitespace(value);

  // Deduplicate leading "<keyword> in <location>. <rest>" using the LAST " in " before the first sentence-ending period
  const firstSentenceMatch = result.match(/^(.+?)(\.(?=\s|$))(.*)$/);
  if (firstSentenceMatch) {
    const [, firstSentence, punct, rest] = firstSentenceMatch;
    const lastInMatch = firstSentence.match(/^(.+)\s+in\s+(.+?)$/i);
    if (lastInMatch) {
      const [, prefix, locPart] = lastInMatch;
      if (hasLocationOverlap(prefix, locPart)) {
        result = `${prefix.trim()}${punct}${rest}`;
      }
    }
  }

  // Collapse any remaining exact duplicate "in <loc> in <loc>" phrases
  result = result.replace(/\bin\s+([a-z0-9][a-z0-9\s&/-]{1,40}?)\s+in\s+\1\b/gi, "in $1");

  return normalizeWhitespace(result);
}

export function truncateMetaDescription(value: string): string {
  const normalized = deduplicateDescriptionLocations(value);

  if (!normalized) {
    return "HiveRift builds conversion-focused websites and digital systems for modern businesses.";
  }

  const MAX_LEN = 155;
  if (normalized.length <= MAX_LEN) {
    return normalized;
  }

  const slice = normalized.slice(0, MAX_LEN);

  // 1. Prefer a clean sentence boundary if it preserves enough informative content
  const lastSentenceEnd = Math.max(
    slice.lastIndexOf(". "),
    slice.lastIndexOf("! "),
    slice.lastIndexOf("? ")
  );
  if (lastSentenceEnd >= 90) {
    return slice.slice(0, lastSentenceEnd + 1).trim();
  }

  // Also check if the character at MAX_LEN - 1 itself ends a sentence
  if (/[.!?]$/.test(slice)) {
    return slice.trim();
  }

  // 2. Otherwise trim cleanly at a word boundary (leaving room for a final period)
  let trimmed = normalized.slice(0, MAX_LEN - 1);
  const lastSpace = trimmed.lastIndexOf(" ");
  if (lastSpace > 40) {
    trimmed = trimmed.slice(0, lastSpace);
  }

  // Strip trailing punctuation and dangling conjunctions/prepositions
  trimmed = trimmed.replace(/[,;:\-–—&\s]+$/g, "");
  while (TRAILING_DANGLING_WORDS.test(trimmed)) {
    trimmed = trimmed.replace(TRAILING_DANGLING_WORDS, "").replace(/[,;:\-–—&\s]+$/g, "");
  }

  if (!trimmed) {
    return "HiveRift builds conversion-focused websites and digital systems for modern businesses.";
  }

  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

export function buildKeywordTitle(primaryKeyword: string, location?: string): string {
  const suffix = " | HiveRift";
  const MAX_TITLE_LEN = 65;

  let cleanKeyword = normalizeWhitespace(primaryKeyword).replace(/\s*\|\s*HiveRift\s*$/i, "").trim();
  const cleanLocation = location ? normalizeWhitespace(location) : "";

  if (!cleanKeyword) {
    return cleanLocation ? `${cleanLocation}${suffix}` : "HiveRift";
  }

  // Do not append location if keyword already contains a geo/location modifier
  if (!cleanLocation || hasLocationOverlap(cleanKeyword, cleanLocation)) {
    return `${cleanKeyword}${suffix}`;
  }

  const fullCandidate = `${cleanKeyword} in ${cleanLocation}${suffix}`;
  if (fullCandidate.length <= MAX_TITLE_LEN) {
    return fullCandidate;
  }

  const shortLocation = shortenLocationForTitle(cleanLocation);
  const shortCandidate = `${cleanKeyword} in ${shortLocation}${suffix}`;
  if (shortCandidate.length <= MAX_TITLE_LEN) {
    return shortCandidate;
  }

  // If even with shortened location it would exceed 65 chars, keep the title clean and concise
  return `${cleanKeyword}${suffix}`;
}
