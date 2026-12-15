import { AppShell } from "@/components/shell/AppShell";
import { SolanaHero } from "@/components/ocean/hero/SolanaHero";
import { AuthorButton } from "@/components/shell/AuthorButton";

export default function Page() {
  return (
    <AppShell variant="immersive">
      <SolanaHero />
      <AuthorButton />
    </AppShell>
  );
}
