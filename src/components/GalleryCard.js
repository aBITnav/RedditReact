import React from 'react';
import Card from 'react-bootstrap/Card';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faThumbsUp, faComment } from '@fortawesome/free-solid-svg-icons';
import { formatCount } from '../utils/reddit';

export default function GalleryCard({ post, onOpen }) {
  return (
    <Card className="gallery-card h-100">
      <button
        type="button"
        className="gallery-card-trigger"
        onClick={() => onOpen(post)}
        aria-label={`Open ${post.title} by u/${post.author}`}
      >
        <div className="gallery-card-media">
          <img
            src={post.url}
            alt={post.title}
            loading="lazy"
            className="gallery-card-img"
          />
        </div>
        <Card.Body className="gallery-card-body">
          <Card.Title className="gallery-card-title" title={post.title}>
            {post.title}
          </Card.Title>
          <div className="gallery-card-meta">
            <span className="meta-author">u/{post.author}</span>
            <span className="meta-stats">
              <span className="meta-stat">
                <FontAwesomeIcon icon={faThumbsUp} className="me-1" />
                {formatCount(post.upvotes)}
              </span>
              <span className="meta-stat">
                <FontAwesomeIcon icon={faComment} className="me-1" />
                {formatCount(post.comments)}
              </span>
            </span>
          </div>
        </Card.Body>
      </button>
    </Card>
  );
}
