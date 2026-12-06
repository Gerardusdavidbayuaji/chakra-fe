import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">Chakra</h1>
      <p className="text-muted-foreground">
        Frontend web application for financial installment payment system
      </p>
      <Button>Get Started</Button>
    </main>
  );
}
