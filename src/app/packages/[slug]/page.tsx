import { notFound, redirect } from 'next/navigation';
import { getAllPackages, getPackageBySlug } from '@/lib/data';

interface PackageRedirectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPackages().map((pkg) => ({ slug: pkg.slug }));
}

export default async function PackageRedirectPage({
  params,
}: PackageRedirectPageProps) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);

  if (!pkg) {
    notFound();
  }

  redirect(`/destinations/${pkg.destinationSlug}/${pkg.slug}`);
}
