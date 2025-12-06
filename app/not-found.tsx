import { Button } from "@/components/ui/button";
import { MainLayout } from "@/components/layout/main-layout";
import Link from "next/link";

export default function NotFound() {
  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6">
          <h1 className="text-6xl font-display font-bold">404</h1>
          <h2 className="text-2xl font-bold">Page Not Found</h2>
          <p className="text-muted-foreground">
            The page you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}

