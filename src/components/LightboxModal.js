import React, { useEffect } from 'react';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChevronLeft,
  faChevronRight,
  faComment,
  faExternalLinkAlt,
  faThumbsUp,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { formatCount } from '../utils/reddit';

export default function LightboxModal({
  posts,
  activeIndex,
  onClose,
  onSelectIndex,
}) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < posts.length;
  const post = isOpen ? posts[activeIndex] : null;
  const hasMultiple = posts.length > 1;

  useEffect(() => {
    if (!isOpen || !hasMultiple) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + posts.length) % posts.length);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % posts.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, hasMultiple, activeIndex, posts.length, onSelectIndex]);

  if (!post) {
    return null;
  }

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + posts.length) % posts.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % posts.length);
  };

  return (
    <Modal
      show={isOpen}
      onHide={onClose}
      size="xl"
      centered
      dialogClassName="lightbox-dialog"
      contentClassName="lightbox-content"
      aria-labelledby="lightbox-modal-title"
    >
      <Modal.Header closeButton closeVariant="white" className="lightbox-header">
        <div className="lightbox-title-wrap">
          <div className="lightbox-badges">
            <Badge bg="info" text="dark" className="me-2">
              {post.subreddit}
            </Badge>
            <span className="lightbox-counter">
              {activeIndex + 1} / {posts.length}
            </span>
          </div>
          <Modal.Title id="lightbox-modal-title" className="lightbox-title">
            {post.title}
          </Modal.Title>
        </div>
      </Modal.Header>

      <Modal.Body className="lightbox-body">
        <div className="lightbox-stage">
          {hasMultiple && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav-prev"
              onClick={handlePrev}
              aria-label="Previous submission"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}

          <img
            src={post.url}
            alt={post.title}
            className="lightbox-img"
          />

          {hasMultiple && (
            <button
              type="button"
              className="lightbox-nav lightbox-nav-next"
              onClick={handleNext}
              aria-label="Next submission"
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}
        </div>
      </Modal.Body>

      <Modal.Footer className="lightbox-footer">
        <div className="lightbox-meta">
          <span className="lightbox-meta-item">
            <FontAwesomeIcon icon={faUser} className="me-1" />
            u/{post.author}
          </span>
          <span className="lightbox-meta-item text-success">
            <FontAwesomeIcon icon={faThumbsUp} className="me-1" />
            {formatCount(post.upvotes)} upvotes
          </span>
          <span className="lightbox-meta-item">
            <FontAwesomeIcon icon={faComment} className="me-1" />
            {formatCount(post.comments)} comments
          </span>
        </div>

        <div className="lightbox-actions">
          <Button
            as="a"
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline-light"
            size="sm"
          >
            Full Size
            <FontAwesomeIcon icon={faExternalLinkAlt} className="ms-2" />
          </Button>
          <Button
            as="a"
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="sm"
          >
            View on Reddit
            <FontAwesomeIcon icon={faExternalLinkAlt} className="ms-2" />
          </Button>
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
}
