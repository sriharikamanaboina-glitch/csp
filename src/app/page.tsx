
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone, List, Map, Camera } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="#" className="flex items-center gap-2 font-bold" prefetch={false}>
            <Megaphone className="h-6 w-6" />
            <span className="">Complaint Hub</span>
          </Link>
          <nav className="ml-auto flex items-center gap-4 sm:gap-6">
            <Link href="/complaints/new" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              Submit Complaint
            </Link>
            <Link href="/complaints" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              View Complaints
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <Image
                src="https://picsum.photos/seed/village/600/400"
                alt="Hero"
                width={600}
                height={400}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                data-ai-hint="rural village"
              />
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Make Your Voice Heard
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Easily submit and track complaints in your local area. Our platform helps connect you with the right people to get your issues resolved.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/complaints/new" prefetch={false}>
                      Submit a Complaint
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/complaints" prefetch={false}>
                      Track Complaints
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-muted">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  A Simple Way to Report Issues
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our app is designed to be simple and accessible for everyone.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card>
                <CardHeader>
                  <CardTitle className="pt-4 flex items-center gap-2"><List />Simple Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Quickly fill out a form with the issue type, description, and location.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="pt-4 flex items-center gap-2"><Map/>Location Tagging</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Pinpoint the exact location of the issue on a map for accurate reporting.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="pt-4 flex items-center gap-2"><Camera/>Photo Upload</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Attach a photo to provide visual context for your complaint.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Complaint Hub. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
