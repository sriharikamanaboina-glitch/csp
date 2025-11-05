
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Printer } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

interface ComplaintData {
  id: string;
  name: string;
  issueType: string;
  description: string;
  location: string;
  priority: 'Emergency' | 'Normal';
  photo?: string | null;
  submittedOn: string;
  status: string;
}

export default function SubmittedPage() {
  const router = useRouter();
  const [complaintData, setComplaintData] = useState<ComplaintData | null>(null);

  useEffect(() => {
    const submittedId = sessionStorage.getItem('submittedComplaintId');
    if (!submittedId) {
      router.push('/complaints/new');
      return;
    }
    
    const allComplaints: ComplaintData[] = JSON.parse(localStorage.getItem('complaints') || '[]');
    const currentComplaint = allComplaints.find(c => c.id === submittedId);

    if (currentComplaint) {
      setComplaintData(currentComplaint);
      // sessionStorage.removeItem('submittedComplaintId');
    } else {
      router.push('/complaints/new');
    }
  }, [router]);

  const handlePrint = () => {
    window.print();
  };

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
  
  if (!complaintData) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p>Loading complaint data...</p>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen py-12 px-4 sm:px-6 lg:px-8 printable-area">
      <Card className="max-w-3xl mx-auto print:shadow-none print:border-none">
        <CardHeader className="flex flex-row items-start justify-between">
          <div>
            <CardTitle>Complaint Submitted Successfully</CardTitle>
            <CardDescription>
              Here is a copy of your submission. You can print this page for your records.
            </CardDescription>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant={getPriorityVariant(complaintData.priority)}>{complaintData.priority}</Badge>
            <Badge variant="secondary">{complaintData.status}</Badge>
            <Button onClick={handlePrint} variant="outline" size="icon" className="print:hidden">
              <Printer className="h-4 w-4" />
              <span className="sr-only">Print</span>
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Full Name</p>
                <p className="font-semibold">{complaintData.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-muted-foreground">Issue Type</p>
                <p className="font-semibold">{complaintData.issueType}</p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Location</p>
              <p className="font-semibold">{complaintData.location}</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-muted-foreground">Description</p>
              <p className="font-semibold whitespace-pre-wrap">{complaintData.description}</p>
            </div>
            {complaintData.photo && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">Attached Photo</p>
                <div className="overflow-hidden rounded-lg border">
                    <Image
                      src={complaintData.photo}
                      alt="Complaint photo"
                      width={800}
                      height={600}
                      className="object-contain"
                    />
                </div>
              </div>
            )}
             <div className="text-xs text-muted-foreground pt-4 border-t mt-4">
              Submitted on: {format(new Date(complaintData.submittedOn), 'PPp')}
            </div>
          </div>
        </CardContent>
      </Card>
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .printable-area, .printable-area * {
            visibility: visible;
          }
          .printable-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
       <div className="max-w-3xl mx-auto mt-6 text-center print:hidden">
          <Button onClick={() => router.push('/complaints')}>View All Complaints</Button>
        </div>
    </div>
  );
}

    