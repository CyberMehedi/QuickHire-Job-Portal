/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#4640DE',
                    50: '#EEEEFF',
                    100: '#DCDCFF',
                    200: '#B9B8FF',
                    300: '#9694FF',
                    400: '#7370FF',
                    500: '#4640DE',
                    600: '#3530C4',
                    700: '#2720AA',
                    800: '#1A1490',
                    900: '#0D0876',
                },
                accent: {
                    DEFAULT: '#2563EB',
                    hover: '#1D4ED8',
                },
                dark: {
                    DEFAULT: '#202430',
                    text: '#25324B',
                    muted: '#515B6F',
                    subtle: '#7C8493',
                },
                light: {
                    DEFAULT: '#F8F8FD',
                    border: '#D6DDEB',
                    bg: '#F1F2F4',
                },
                footer: {
                    DEFAULT: '#202430',
                    muted: '#D1D5DB',
                },
                success: '#56CDAD',
                warning: '#FFB836',
                danger: '#FF6550',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            fontSize: {
                hero: ['56px', { lineHeight: '67px', fontWeight: '700' }],
            },
            maxWidth: {
                container: '1280px',
            },
            boxShadow: {
                card: '0 2px 18px rgba(0,0,0,0.06)',
                'card-hover': '0 4px 24px rgba(70,64,222,0.15)',
            },
            borderRadius: {
                card: '8px',
            },
        },
    },
    plugins: [],
}
