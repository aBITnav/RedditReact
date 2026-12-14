import React from 'react';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Spinner from 'react-bootstrap/Spinner';

const SKELETON_ITEMS = [0, 1, 2, 3, 4, 5, 6, 7];

export default function GallerySkeleton({ subreddit }) {
  return (
    <div className="gallery-loading" role="status" aria-live="polite">
      <div className="loading-banner">
        <Spinner animation="border" size="sm" variant="info" className="me-2" />
        <span>Fetching images from r/{subreddit}...</span>
      </div>

      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {SKELETON_ITEMS.map((item) => (
          <Col key={item}>
            <div className="skeleton-card" aria-hidden="true">
              <div className="skeleton-media shimmer" />
              <div className="skeleton-body">
                <div className="skeleton-line skeleton-line-lg shimmer" />
                <div className="skeleton-line skeleton-line-sm shimmer" />
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
}
