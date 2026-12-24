const isProduction = () => process.env.NODE_ENV === 'production';

export const env = {
  get isProduction() {
    return isProduction();
  },
  get clientUrls() {
    return (process.env.CLIENT_URL || 'http://localhost:5173')
      .split(',')
      .map((url) => url.trim().replace(/\/$/, ''));
  },
  get jwtSecret() {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
      throw new Error('JWT_SECRET must be set to at least 32 characters');
    }
    return secret;
  },
};
