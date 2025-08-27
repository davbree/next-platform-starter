import '../styles/globals.css';
import { Footer } from '../components/footer';
import { Header } from '../components/header';
import { ThemeProvider } from '../components/theme-provider';
import { ClientWrapper } from '../components/client-wrapper';

export const metadata = {
    title: {
        template: '%s | Netlify',
        default: 'Netlify Starter'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body className="antialiased">
                <ThemeProvider>
                    <ClientWrapper>
                        <Header />
                        <main className="grow">{children}</main>
                        <Footer />
                    </ClientWrapper>
                </ThemeProvider>
            </body>
        </html>
    );
}
