import VpcsPage from '@/app/vpcs/page';

export function generateStaticParams() {
  return [{ id: 'default' }]; // Hoặc danh sách ID cố định của bạn
}

export default function ContactIdPage() {
  return <VpcsPage />;
}