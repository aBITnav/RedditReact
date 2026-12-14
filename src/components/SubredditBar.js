import React, { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import {
  PRESET_SUBREDDITS,
  SORT_OPTIONS,
  sanitizeSubreddit,
} from '../utils/reddit';

export default function SubredditBar({
  activeSubreddit,
  sort,
  loading,
  onSelectSubreddit,
  onChangeSort,
}) {
  const [query, setQuery] = useState(activeSubreddit);

  useEffect(() => {
    setQuery(activeSubreddit);
  }, [activeSubreddit]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleaned = sanitizeSubreddit(query);
    if (cleaned) {
      onSelectSubreddit(cleaned);
    }
  };

  return (
    <section className="explorer-controls" aria-label="Subreddit explorer controls">
      <Form onSubmit={handleSubmit} className="search-row">
        <InputGroup className="subreddit-input-group">
          <InputGroup.Text className="subreddit-prefix" id="subreddit-prefix">
            r/
          </InputGroup.Text>
          <Form.Control
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Enter a subreddit (e.g. pics, earthporn)"
            aria-label="Subreddit name"
            aria-describedby="subreddit-prefix"
            className="subreddit-input"
          />
          <Button
            type="submit"
            variant="primary"
            disabled={loading || !sanitizeSubreddit(query)}
            className="explore-btn"
          >
            <FontAwesomeIcon icon={faSearch} className="me-2" />
            Explore
          </Button>
        </InputGroup>

        <div className="sort-group" role="group" aria-label="Sort posts by">
          {SORT_OPTIONS.map((option) => (
            <Button
              key={option.value}
              type="button"
              size="sm"
              variant={sort === option.value ? 'light' : 'outline-secondary'}
              className={`sort-pill ${sort === option.value ? 'is-active' : ''}`}
              onClick={() => onChangeSort(option.value)}
              disabled={loading && sort === option.value}
            >
              {option.label}
            </Button>
          ))}
        </div>
      </Form>

      <div className="preset-pills" aria-label="Popular subreddit presets">
        {PRESET_SUBREDDITS.map((name) => {
          const isActive =
            activeSubreddit.toLowerCase() === name.toLowerCase();
          return (
            <button
              key={name}
              type="button"
              className={`preset-pill ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectSubreddit(name)}
              aria-pressed={isActive}
            >
              r/{name}
            </button>
          );
        })}
      </div>
    </section>
  );
}
