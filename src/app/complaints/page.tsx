
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Megaphone } from "lucide-react";
import { format } from 'date-fns';

interface Complaint {
  id: string;
  issueType: string;
  description: string;
  priority: 'Emergency' | 'Normal';
  status: string;
  submittedOn: string;
  officerResponse?: string;
}

// Mock data for initial complaints, will be supplemented by local storage
const initialComplaints: Complaint[] = [
  { id: '1', issueType: 'Water Supply', description: 'No water in our area for the last 3 days.', priority: 'Emergency', status: 'Received', submittedOn: '2024-07-28T09:00:00.000Z' },
  { id: '2', issueType: 'Roads', description: 'Large pothole on the main road causing traffic issues.', priority: 'Normal', status: 'In Progress', submittedOn: '2024-07-27T10:00:00.000Z', officerResponse: 'Public Works Dept - Officer Kumar: I will complete the work within 2 days.' },
  { id: '3', issueType: 'Electricity', description: 'Frequent power cuts in the evening.', priority: 'Normal', status: 'Resolved', submittedOn: '2024-07-25T17:30:00.000Z', officerResponse: 'Electricity Board - Officer Singh: The issue has been resolved as of July 26th.' },
];

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);

  useEffect(() => {
    // This code runs only on the client, after the component mounts
    const storedComplaints: Complaint[] = JSON.parse(localStorage.getItem('complaints') || '[]');
    // Combine initial mock data with stored data, ensuring no duplicates
    const combined = [...storedComplaints, ...initialComplaints.filter(ic => !storedComplaints.find(sc => sc.id === ic.id))];
    
    // Sort by priority then submission date
    combined.sort((a, b) => {
      if (a.priority === 'Emergency' && b.priority !== 'Emergency') return -1;
      if (a.priority !== 'Emergency' && b.priority === 'Emergency') return 1;
      return new Date(b.submittedOn).getTime() - new Date(a.submittedOn).getTime();
    });


    setComplaints(combined);
  }, []);

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" => {
    switch (status) {
      case 'Resolved':
        return 'default'; // Using default for green-like color
      case 'In Progress':
        return 'secondary';
      case 'Received':
        return 'outline';
      default:
        return 'outline';
    }
  }

  const getPriorityVariant = (priority: string): "destructive" | "secondary" => {
    switch (priority) {
      case 'Emergency':
        return 'destructive';
      case 'Normal':
        return 'secondary';
      default:
        return 'secondary';
    }
  }
  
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
        <Card>
          <CardHeader>
            <CardTitle>Complaint Status</CardTitle>
            <CardDescription>Here is a list of all submitted complaints and their current status.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Priority</TableHead>
                  <TableHead>Issue Type</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Submitted On</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Officer Response</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complaints.length > 0 ? (
                  complaints.map((complaint) => (
                    <TableRow key={complaint.id}>
                       <TableCell>
                        <Badge variant={getPriorityVariant(complaint.priority)}>
                          {complaint.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>{complaint.issueType}</TableCell>
                      <TableCell className="max-w-sm truncate">{complaint.description}</TableCell>
                      <TableCell>{format(new Date(complaint.submittedOn), 'PPp')}</TableCell>
                      <TableCell>
                        <Badge variant={getStatusVariant(complaint.status)}>
                          {complaint.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{complaint.officerResponse || 'Awaiting assignment'}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center">No complaints submitted yet.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

    