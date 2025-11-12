module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand / app specific
        brand: {
          bg: '#131B29',
          text: '#F0F4F8',
          quoteHeaderText: '#8698AA',
          buyPriceText: '#00B15D',
          sellPriceText: '#FF5B5A',
          quoteRowHoverBg: '#1E3059',
          buyAccumBar: 'rgba(16, 186, 104, 0.12)',
          sellAccumBar: 'rgba(255, 90, 90, 0.12)',
          flashGreenBg: 'rgba(0, 177, 93, 0.5)',
          flashRedBg: 'rgba(255, 91, 90, 0.5)',
          flashNeutralBg: 'rgba(134, 152, 170, 0.12)',
        },
      }
    },
  },
  plugins: [],
};
