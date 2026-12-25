import { notFound } from 'next/navigation';
import { BuildShell } from '@/components/build-shell';
import { BUILD_SUMMARIES, buildBySlug } from '@/data/builds';

export default async function BuildLayout({ children, params }: LayoutProps<'/builds/[build]'>) {
  const build = buildBySlug((await params).build);
  if (!build) notFound();
  return <BuildShell build={build} builds={BUILD_SUMMARIES}>{children}</BuildShell>;
}
