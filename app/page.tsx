import StoreClientShell from "@/components/StoreClientShell";
import { fetchKampalaFourReleases } from "@/lib/github-releases";

export const revalidate = 180;

export default async function HomePage() {
  const initialFeed = await fetchKampalaFourReleases();
  return <StoreClientShell initialFeed={initialFeed} />;
}
