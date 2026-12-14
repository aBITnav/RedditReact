export const PRESET_SUBREDDITS = [
  'pics',
  'earthporn',
  'spaceporn',
  'aww',
  'wallpapers',
  'Cats',
  'OldSchoolCool',
  'astrophotography',
];

export const SORT_OPTIONS = [
  { value: 'hot', label: 'Hot' },
  { value: 'top', label: 'Top' },
  { value: 'new', label: 'New' },
];

const DIRECT_IMAGE_EXTENSIONS = /\.(jpe?g|png|gif|webp)(\?.*)?$/i;
const IMAGE_HOSTS = [
  'https://i.redd.it/',
  'https://i.imgur.com/',
  'https://preview.redd.it/',
];

export function sanitizeSubreddit(raw) {
  if (!raw) {
    return '';
  }
  return raw
    .trim()
    .replace(/^https?:\/\/(www\.|old\.)?reddit\.com\/r\//i, '')
    .replace(/^\/?r\//i, '')
    .replace(/\/.*$/, '')
    .replace(/[^a-zA-Z0-9_]/g, '');
}

export function isDirectImagePost(post) {
  if (!post || post.over_18 || post.is_video) {
    return false;
  }
  const imageUrl = post.url_overridden_by_dest || post.url || '';
  if (!imageUrl.startsWith('https://')) {
    return false;
  }
  if (post.post_hint === 'image') {
    return true;
  }
  if (IMAGE_HOSTS.some((prefix) => imageUrl.startsWith(prefix))) {
    return DIRECT_IMAGE_EXTENSIONS.test(imageUrl);
  }
  return DIRECT_IMAGE_EXTENSIONS.test(imageUrl);
}

export function extractImagePosts(payload) {
  const children = payload?.data?.children;
  if (!Array.isArray(children)) {
    return [];
  }

  return children
    .map((item) => item?.data)
    .filter(isDirectImagePost)
    .map((post) => ({
      id: post.id,
      title: post.title || 'Untitled post',
      author: post.author || 'unknown',
      upvotes: typeof post.ups === 'number' ? post.ups : 0,
      comments: typeof post.num_comments === 'number' ? post.num_comments : 0,
      subreddit: post.subreddit_name_prefixed || `r/${post.subreddit}`,
      url: post.url_overridden_by_dest || post.url,
      permalink: post.permalink
        ? `https://www.reddit.com${post.permalink}`
        : post.url,
    }));
}

export function formatCount(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    return '0';
  }
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (value >= 1000) {
    return `${(value / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(value);
}

export async function fetchSubredditImages(subreddit, sort = 'hot', signal) {
  const cleanName = sanitizeSubreddit(subreddit);
  if (!cleanName) {
    throw new Error('Please enter a valid subreddit name (letters, numbers, and underscores).');
  }

  const endpoint = `https://www.reddit.com/r/${encodeURIComponent(
    cleanName
  )}/${encodeURIComponent(sort)}.json?limit=36&raw_json=1`;

  let response;
  try {
    response = await fetch(endpoint, {
      signal,
      headers: {
        Accept: 'application/json',
      },
    });
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw err;
    }
    const corsError = new Error(
      `Could not reach Reddit for r/${cleanName}. Reddit may be rate-limiting requests or blocking cross-origin (CORS) access from your browser/network.`
    );
    corsError.code = 'NETWORK_OR_CORS';
    throw corsError;
  }

  if (response.status === 404) {
    throw new Error(`Subreddit r/${cleanName} was not found.`);
  }
  if (response.status === 403) {
    throw new Error(`Subreddit r/${cleanName} is private, banned, or restricted.`);
  }
  if (response.status === 429) {
    const rateLimitError = new Error(
      `Reddit is currently rate-limiting requests (HTTP 429). Wait a few seconds and try again.`
    );
    rateLimitError.code = 'RATE_LIMIT';
    throw rateLimitError;
  }
  if (!response.ok) {
    throw new Error(
      `Reddit returned an unexpected error (HTTP ${response.status}) while loading r/${cleanName}.`
    );
  }

  const data = await response.json();
  return extractImagePosts(data);
}
