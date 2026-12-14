import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

const MOCK_RESPONSE = {
  data: {
    children: [
      {
        data: {
          id: 'abc123',
          title: 'Sunset over the mountains',
          author: 'mountain_explorer',
          ups: 4200,
          num_comments: 128,
          subreddit: 'pics',
          subreddit_name_prefixed: 'r/pics',
          post_hint: 'image',
          over_18: false,
          is_video: false,
          url: 'https://i.redd.it/sunset.jpg',
          permalink: '/r/pics/comments/abc123/sunset_over_the_mountains/',
        },
      },
    ],
  },
};

afterEach(() => {
  jest.restoreAllMocks();
});

test('renders Reddit Gallery explorer with preset subreddit pills and loads posts', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => MOCK_RESPONSE,
  });

  render(<App />);

  expect(
    screen.getByRole('heading', { name: /Reddit Gallery/i })
  ).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'r/pics' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'r/earthporn' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'r/spaceporn' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'r/aww' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'r/wallpapers' })).toBeInTheDocument();

  const cardTitle = await screen.findByText('Sunset over the mountains');
  expect(cardTitle).toBeInTheDocument();

  fireEvent.click(cardTitle);
  expect(await screen.findByRole('dialog')).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /View on Reddit/i })).toBeInTheDocument();
});

test('shows graceful error alert when Reddit blocks or fails a request', async () => {
  jest.spyOn(global, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

  render(<App />);

  expect(await screen.findByRole('alert')).toBeInTheDocument();
  expect(screen.getByText(/Unable to load r\/pics/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Try Again/i })).toBeInTheDocument();
});
