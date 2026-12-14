import React, { useCallback, useEffect, useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faExclamationTriangle,
  faExternalLinkAlt,
  faImages,
  faSyncAlt,
} from '@fortawesome/free-solid-svg-icons';
import './App.css';
import GalleryCard from './components/GalleryCard';
import GallerySkeleton from './components/GallerySkeleton';
import LightboxModal from './components/LightboxModal';
import SubredditBar from './components/SubredditBar';
import { fetchSubredditImages } from './utils/reddit';

const DEFAULT_SUBREDDIT = 'pics';

export default function App() {
  const [subreddit, setSubreddit] = useState(DEFAULT_SUBREDDIT);
  const [sort, setSort] = useState('hot');
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [reloadToken, setReloadToken] = useState(0);

  const handleSelectSubreddit = useCallback((nextSubreddit) => {
    setActiveIndex(null);
    setSubreddit(nextSubreddit);
  }, []);

  const handleChangeSort = useCallback((nextSort) => {
    setActiveIndex(null);
    setSort(nextSort);
  }, []);

  const handleRetry = useCallback(() => {
    setReloadToken((count) => count + 1);
  }, []);

  useEffect(() => {
    const controller =
      typeof AbortController !== 'undefined' ? new AbortController() : null;
    let isCancelled = false;

    async function loadGallery() {
      setLoading(true);
      setError(null);

      try {
        const items = await fetchSubredditImages(
          subreddit,
          sort,
          controller ? controller.signal : undefined
        );
        if (!isCancelled) {
          setPosts(items);
        }
      } catch (err) {
        if (!isCancelled && err?.name !== 'AbortError') {
          setPosts([]);
          setError({
            message:
              err?.message ||
              `Unable to load images from r/${subreddit}. Please try again.`,
            code: err?.code || 'UNKNOWN',
          });
        }
      } finally {
        if (!isCancelled) {
          setLoading(false);
        }
      }
    }

    loadGallery();

    return () => {
      isCancelled = true;
      if (controller) {
        controller.abort();
      }
    };
  }, [subreddit, sort, reloadToken]);

  const handleOpenPost = useCallback(
    (selectedPost) => {
      const idx = posts.findIndex((item) => item.id === selectedPost.id);
      if (idx !== -1) {
        setActiveIndex(idx);
      }
    },
    [posts]
  );

  const handleCloseLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  return (
    <div className="app-shell">
      <header className="app-hero">
        <Container>
          <div className="hero-brand">
            <span className="hero-icon" aria-hidden="true">
              <FontAwesomeIcon icon={faImages} />
            </span>
            <div>
              <h1 className="hero-title">Reddit Gallery</h1>
              <p className="hero-subtitle">
                Subreddit Image Explorer — browse curated communities or search any subreddit in a clean lightbox viewer.
              </p>
            </div>
          </div>

          <SubredditBar
            activeSubreddit={subreddit}
            sort={sort}
            loading={loading}
            onSelectSubreddit={handleSelectSubreddit}
            onChangeSort={handleChangeSort}
          />
        </Container>
      </header>

      <main className="app-main">
        <Container>
          <div className="gallery-toolbar">
            <div>
              <h2 className="gallery-heading">r/{subreddit}</h2>
              {!loading && !error && (
                <span className="gallery-count">
                  {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
                </span>
              )}
            </div>
            <Button
              type="button"
              variant="outline-light"
              size="sm"
              onClick={handleRetry}
              disabled={loading}
              className="refresh-btn"
            >
              <FontAwesomeIcon
                icon={faSyncAlt}
                spin={loading}
                className="me-2"
              />
              Refresh
            </Button>
          </div>

          {loading && <GallerySkeleton subreddit={subreddit} />}

          {!loading && error && (
            <Alert variant="dark" className="error-panel" role="alert">
              <div className="error-panel-content">
                <FontAwesomeIcon
                  icon={faExclamationTriangle}
                  className="error-icon"
                />
                <div className="error-copy">
                  <Alert.Heading as="h3" className="h5 mb-2">
                    Unable to load r/{subreddit}
                  </Alert.Heading>
                  <p className="mb-3">{error.message}</p>
                  <div className="error-actions">
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={handleRetry}
                    >
                      <FontAwesomeIcon icon={faSyncAlt} className="me-2" />
                      Try Again
                    </Button>
                    <Button
                      as="a"
                      href={`https://www.reddit.com/r/${encodeURIComponent(
                        subreddit
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-light"
                      size="sm"
                    >
                      Open r/{subreddit} on Reddit
                      <FontAwesomeIcon
                        icon={faExternalLinkAlt}
                        className="ms-2"
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </Alert>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="empty-panel">
              <FontAwesomeIcon icon={faImages} className="empty-icon" />
              <h3 className="h5 mb-2">No direct image posts in r/{subreddit}</h3>
              <p className="text-muted mb-3">
                This subreddit may consist mostly of text discussions or video links. Try switching the sort order or picking a photography preset above.
              </p>
              <Button
                type="button"
                variant="outline-info"
                size="sm"
                onClick={() => handleSelectSubreddit(DEFAULT_SUBREDDIT)}
              >
                Explore r/{DEFAULT_SUBREDDIT}
              </Button>
            </div>
          )}

          {!loading && !error && posts.length > 0 && (
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
              {posts.map((post) => (
                <Col key={post.id}>
                  <GalleryCard post={post} onOpen={handleOpenPost} />
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </main>

      <footer className="app-footer">
        <Container className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>Reddit Gallery — Subreddit Image Explorer</span>
          <span>Click any card to open the lightbox • Use ← / → keys to navigate</span>
        </Container>
      </footer>

      <LightboxModal
        posts={posts}
        activeIndex={activeIndex}
        onClose={handleCloseLightbox}
        onSelectIndex={setActiveIndex}
      />
    </div>
  );
}
