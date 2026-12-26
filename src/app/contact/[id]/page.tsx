import VpcsPage from '@/app/vpcs/page';

export function generateStaticParams() {
    return [
        { id: 'default' }
    ];
}

export default function ContactIdPage() {
    return <VpcsPage />;
}