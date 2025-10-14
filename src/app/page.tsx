
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Mountain, Zap, Leaf, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const featureImage1 = PlaceHolderImages.find(p => p.id === "feature-1")
  const featureImage2 = PlaceHolderImages.find(p => p.id === "feature-2")
  const featureImage3 = PlaceHolderImages.find(p => p.id === "feature-3")

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="#" className="flex items-center gap-2 font-bold" prefetch={false}>
            <Mountain className="h-6 w-6" />
            <span className="">Acme Inc</span>
          </Link>
          <nav className="ml-auto flex items-center gap-4 sm:gap-6">
            <Link href="#" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              Features
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              Pricing
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              About
            </Link>
            <Link href="#" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
              Contact
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
               <Image
                src="https://picsum.photos/seed/1/600/400"
                alt="Hero"
                width={600}
                height={400}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                data-ai-hint="abstract building"
              />
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                    Unlock Your Potential with Our Innovative Solution
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Our platform empowers you to achieve your goals faster and more efficiently. Say goodbye to complexity
                    and hello to seamless productivity.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="#" prefetch={false}>
                      Get Started
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="#" prefetch={false}>
                      Learn More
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
                  Everything You Need to Succeed
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our feature-rich platform provides you with the tools to streamline your workflow and boost your
                  productivity.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 lg:max-w-none mt-12">
              <Card>
                <CardHeader>
                  {featureImage1 && <Image src={featureImage1.imageUrl} alt={featureImage1.description} width={400} height={250} className="rounded-t-lg aspect-[16/9] object-cover" data-ai-hint={featureImage1.imageHint}/>}
                  <CardTitle className="pt-4 flex items-center gap-2"><Zap />Lightning Fast</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Experience unparalleled speed and performance. Our infrastructure is optimized for responsiveness.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  {featureImage2 && <Image src={featureImage2.imageUrl} alt={featureImage2.description} width={400} height={250} className="rounded-t-lg aspect-[16/9] object-cover" data-ai-hint={featureImage2.imageHint}/>}
                  <CardTitle className="pt-4 flex items-center gap-2"><Leaf/>Eco-Friendly</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">We're committed to sustainability. Our services are powered by renewable energy sources.</p>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  {featureImage3 && <Image src={featureImage3.imageUrl} alt={featureImage3.description} width={400} height={250} className="rounded-t-lg aspect-[16/9] object-cover" data-ai-hint={featureImage3.imageHint}/>}
                  <CardTitle className="pt-4 flex items-center gap-2"><Shield/>Secure by Default</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Your data is safe with us. We employ top-tier security measures to protect your information.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 Acme Inc. All rights reserved.</p>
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
