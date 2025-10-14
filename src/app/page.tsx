
export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <main className="flex flex-col items-center justify-center w-full flex-1 px-20 text-center">
        <h1 className="text-5xl font-bold">
          Welcome to your new app!
        </h1>
        <p className="mt-3 text-2xl text-muted-foreground">
          Get started by editing{' '}
          <code className="p-2 font-mono text-lg bg-muted rounded-md">
            src/app/page.tsx
          </code>
        </p>
      </main>
    </div>
  );
}
