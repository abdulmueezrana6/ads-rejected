import '@/assets/css/index.css';
import DisableDevtool from '@/components/disable-devtool';
import { config } from '@fortawesome/fontawesome-svg-core';
import '@fortawesome/fontawesome-svg-core/styles.css';
import { Roboto, Roboto_Mono } from 'next/font/google';
import { headers } from 'next/headers';
config.autoAddCss = false;

const robotoSans = Roboto({
    subsets: ['latin'],
    weight: ['400', '500', '700'],
    display: 'swap',
    variable: '--font-roboto-sans',
});

const robotoMono = Roboto_Mono({
    subsets: ['latin'],
    weight: ['400', '700'],
    display: 'swap',
    variable: '--font-roboto-mono',
});

export const generateMetadata = async () => {
    const base =
        typeof window !== 'undefined'
            ? window.location.origin
            : 'https://example.com';

    return {
        title: 'Home page',
        metadataBase: new URL(base),
        viewport: {
            width: 'device-width',
            initialScale: 1,
            maximumScale: 1,
            userScalable: false,
            viewportFit: 'cover'
        },
    };
};

const RootLayout = async ({
    children
}: Readonly<{
    children: React.ReactNode;
}>) => {
    return (
        <html lang='en' data-scroll-behavior='smooth' className='max-w-full overflow-x-hidden'>
            <body className={`${robotoSans.variable} ${robotoMono.variable} antialiased max-w-full overflow-x-hidden`}>
                <DisableDevtool />
                {children}
            </body>
        </html>
    );
};

export default RootLayout;
