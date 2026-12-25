import type { Metadata } from 'next';
import { NowTab } from '@/components/tabs/now';
import { BUILDS } from '@/data/builds';
import { buildMetadata } from '@/lib/build-metadata';

export const dynamicParams = false;
export const generateStaticParams = () => BUILDS.map((b) => ({ build: b.slug }));
export const generateMetadata = async ({ params }: PageProps<'/builds/[build]'>): Promise<Metadata> => buildMetadata((await params).build, 'now');

export default function BuildPage() {
  return <NowTab />;
}
