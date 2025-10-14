
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Megaphone, Mic, MapPin, Upload } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

export default function NewComplaintPage() {
  const { toast } = useToast();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Placeholder for form submission logic
    toast({
      title: "Complaint Submitted",
      description: "Thank you for your submission. We will look into it shortly.",
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 font-bold" prefetch={false}>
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
      <main className="flex-1 container py-8">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Submit a New Complaint</CardTitle>
            <CardDescription>Please fill out the form below to submit your complaint.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="issue-type">Type of Issue</Label>
                <Select>
                  <SelectTrigger id="issue-type">
                    <SelectValue placeholder="Select issue type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="water">Water Supply</SelectItem>
                    <SelectItem value="electricity">Electricity</SelectItem>
                    <SelectItem value="roads">Roads</SelectItem>
                    <SelectItem value="waste">Waste Management</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <div className="relative">
                  <Textarea id="description" placeholder="Please describe the issue in detail." className="pr-10" />
                  <Button type="button" variant="ghost" size="icon" className="absolute top-2 right-2">
                    <Mic className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                  <Input id="location" placeholder="Enter location or use map" className="pr-10" />
                  <Button type="button" variant="ghost" size="icon" className="absolute top-1 right-1 h-8 w-8">
                    <MapPin className="h-4 w-4" />
                  </Button>
                </div>
                 <div className="h-64 bg-muted rounded-md mt-2 flex items-center justify-center">
                  <p className="text-muted-foreground">Map will be here</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="photo">Upload Photo</Label>
                 <div className="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-6 flex flex-col items-center justify-center">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mt-2">Drag & drop or click to upload</p>
                  <Input id="photo" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                </div>
              </div>
              <Button type="submit" className="w-full">Submit Complaint</Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
