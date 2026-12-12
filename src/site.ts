// Add confirmed public links here. Unset links are not rendered as fake buttons.
export const site = {
  creator: '',
  youtubeUrl: 'https://www.youtube.com/@chopwell',
  testflightUrl: 'https://testflight.apple.com/join/YsnJR36f',
  contactEmail: '',
};
export const withBase = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
