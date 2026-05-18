module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg1: '#EEF7F7',
        bg2: '#F6F1EC',
        brandGreen1: '#9ACD32',
        brandGreen2: '#7CB518',
        brandGreen3: '#4F772D',
        brandGreen4: '#31572C'
      },
      boxShadow: {
        soft: '0 10px 40px rgba(0,0,0,0.06)'
      },
      borderRadius: {
        'container': '32px'
      }
    }
  },
  plugins: [],
}
