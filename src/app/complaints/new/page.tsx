
'use client'

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Megaphone, Mic, MapPin, Upload, X, Loader2, Camera, Phone } from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import { useState, useRef, useMemo, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { translateComplaintDescription } from "@/ai/flows/translate-complaint-description";
import { translations } from "./translations";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

type TargetField = "name" | "issueType" | "description";

const indianLanguages = [
  { value: "en-IN", label: "English (India)" },
  { value: "hi-IN", label: "Hindi" },
  { value: "bn-IN", label: "Bengali" },
  { value: "te-IN", label: "Telugu" },
  { value: "mr-IN", label: "Marathi" },
  { value: "ta-IN", label: "Tamil" },
  { value: "gu-IN", label: "Gujarati" },
  { value: "kn-IN", label: "Kannada" },
  { value: "ml-IN", label: "Malayalam" },
  { value: "pa-IN", label: "Punjabi" },
  { value: "ur-IN", label: "Urdu" },
];

const issueEmergencyContacts: { [key: string]: { name: string, phone: string, translationKey: string } | null } = {
  "Water Supply": { name: "Water Board Helpline", phone: "1916", translationKey: 'waterDepartment' },
  "Electricity": { name: "Electricity Helpline", phone: "1912", translationKey: 'electricityDepartment' },
  "Roads": { name: "Municipal Corporation", phone: "155304", translationKey: 'municipalCorporation' },
  "Waste Management": { name: "Solid Waste Management", phone: "155304", translationKey: 'wasteManagementDepartment' },
  "Other": null,
};


export default function NewComplaintPage() {
  const { toast, dismiss } = useToast();
  const router = useRouter();
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  
  const [isListening, setIsListening] = useState<TargetField | null>(null);
  const [isTranslating, setIsTranslating] = useState<TargetField | null>(null);

  const [name, setName] = useState("");
  const [issueType, setIssueType] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [isFetchingLocation, setIsFetchingLocation] = useState(false);
  const [selectedLang, setSelectedLang] = useState("en-IN");
  const [priority, setPriority] = useState("Normal");
  
  const recognitionRef = useRef<any>(null);
  const listeningToastIdRef = useRef<string | null>(null);

  const t = useMemo(() => translations[selectedLang] || translations['en-IN'], [selectedLang]);
  const activeEmergencyContact = useMemo(() => issueEmergencyContacts[issueType] || null, [issueType]);

  const [showCamera, setShowCamera] = useState(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    return () => {
      // Cleanup stream when component unmounts
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCameraClick = async () => {
     if (showCamera) {
      setShowCamera(false);
       if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
      return;
    }

    setShowCamera(true);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast({
        variant: 'destructive',
        title: 'Camera not supported',
        description: 'Your browser does not support camera access.',
      });
      setHasCameraPermission(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      setHasCameraPermission(true);
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      setHasCameraPermission(false);
      setShowCamera(false);
      toast({
        variant: 'destructive',
        title: 'Camera Access Denied',
        description: 'Please enable camera permissions in your browser settings.',
      });
    }
  };
  
  const handleTakePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
      
      const dataUrl = canvas.toDataURL('image/jpeg');
      setPhotoPreview(dataUrl);

      // Convert data URL to file
      fetch(dataUrl)
        .then(res => res.blob())
        .then(blob => {
          const file = new File([blob], "camera-photo.jpg", { type: "image/jpeg" });
          setPhoto(file);
        });

      // Stop camera and hide view
      setShowCamera(false);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    }
  };


  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    
    const complaintData = {
      id: Date.now().toString(), // Simple unique ID
      name: name,
      issueType: issueType,
      description: description,
      location: location,
      photo: photoPreview,
      priority: priority,
      status: 'Received',
      submittedOn: new Date().toISOString(),
    };

    // Store in local storage
    const existingComplaints = JSON.parse(localStorage.getItem('complaints') || '[]');
    localStorage.setItem('complaints', JSON.stringify([complaintData, ...existingComplaints]));

    // Pass just the ID to the confirmation page via session storage
    sessionStorage.setItem('submittedComplaintId', complaintData.id);

    toast({
      title: "Complaint Submitted",
      description: "Redirecting to confirmation page.",
    });

    router.push('/complaints/submitted');
  };

  const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        toast({
          variant: "destructive",
          title: "File too large",
          description: "Please upload an image smaller than 4MB.",
        });
        return;
      }
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
    const fileInput = document.getElementById('photo') as HTMLInputElement;
    if(fileInput) {
      fileInput.value = "";
    }
  }

  const handleMicClick = (targetField: TargetField) => {
    if (!('webkitSpeechRecognition' in window)) {
      toast({
        variant: 'destructive',
        title: 'Browser not supported',
        description: 'Speech recognition is not supported in your browser.',
      });
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(null);
      if(listeningToastIdRef.current) {
        dismiss(listeningToastIdRef.current);
        listeningToastIdRef.current = null;
      }
      toast({
          title: "Stopped listening.",
          description: "Mic was turned off.",
      });
      return;
    }

    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = selectedLang;

    recognition.onstart = () => {
      setIsListening(targetField);
      const { id } = toast({ 
          title: `Listening for ${targetField.replace(/([A-Z])/g, ' $1')}...`,
          description: "Speak into your microphone now."
      });
      listeningToastIdRef.current = id;
    };

    recognition.onend = () => {
        setIsListening(null);
        if(listeningToastIdRef.current){
             toast({
                id: listeningToastIdRef.current,
                title: "Finished listening.",
            });
            listeningToastIdRef.current = null;
        }
    };

    recognition.onerror = (event: any) => {
      setIsListening(null);
      if(listeningToastIdRef.current){
        dismiss(listeningToastIdRef.current);
        listeningToastIdRef.current = null;
      } 
      toast({
          variant: 'destructive',
          title: 'Speech recognition error',
          description: event.error === 'no-speech' ? 'No speech was detected.' : 'There was an error with speech recognition.',
      });
    };

    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (!transcript) {
        toast({
          variant: 'destructive',
          title: 'Could not hear you',
          description: 'Please try speaking again.'
        });
        return;
      }
      
      setIsTranslating(targetField);
      
      try {
        let translatedText = transcript;
        if (selectedLang !== 'en-IN') {
           const result = await translateComplaintDescription({ text: transcript });
           translatedText = result.translatedText;
           toast({
             title: "Text translated",
             description: `Your speech has been translated to English.`
           });
        }
        
        switch (targetField) {
          case 'name':
            setName(translatedText);
            break;
          case 'issueType':
            const validTypes = ["Water Supply", "Electricity", "Roads", "Waste Management", "Other"];
            const matchedType = validTypes.find(t => translatedText.toLowerCase().includes(t.toLowerCase()));
            setIssueType(matchedType || "Other");
            break;
          case 'description':
            setDescription(translatedText);
            break;
        }

      } catch (error) {
        console.error("Translation error:", error);
         switch (targetField) {
          case 'name':
            setName(transcript);
            break;
          case 'issueType':
             const validTypes = ["Water Supply", "Electricity", "Roads", "Waste Management", "Other"];
             const matchedType = validTypes.find(t => transcript.toLowerCase().includes(t.toLowerCase()));
             setIssueType(matchedType || "Other");
            break;
          case 'description':
            setDescription(transcript);
            break;
        }
        toast({
          variant: "destructive",
          title: "Translation failed",
          description: "Could not translate the text. Using original transcript."
        });
      } finally {
        setIsTranslating(null);
      }
    };
    
    recognition.start();
    recognitionRef.current = recognition;
  };

  const handleLocationClick = () => {
    if (navigator.geolocation) {
      setIsFetchingLocation(true);
      toast({
        title: "Fetching Location...",
        description: "Please wait while we get your current location.",
      });
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          try {
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
            const data = await response.json();
            
            if (data && data.display_name) {
              setLocation(data.display_name);
              toast({
                title: "Location Detected",
                description: "Your address has been filled in.",
              });
            } else {
              const locationString = `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`;
              setLocation(locationString);
              toast({
                variant: "destructive",
                title: "Could not find address",
                description: "Using coordinates instead.",
              });
            }
          } catch (error) {
            console.error("Reverse geocoding error:", error);
            const locationString = `Lat: ${latitude.toFixed(4)}, Lon: ${longitude.toFixed(4)}`;
            setLocation(locationString);
            toast({
              variant: "destructive",
              title: "Could not fetch address",
              description: "There was an issue finding your address. Using coordinates.",
            });
          } finally {
            setIsFetchingLocation(false);
          }
        },
        (error) => {
          setIsFetchingLocation(false);
          toast({
            variant: "destructive",
            title: "Location Error",
            description: "Could not retrieve your location. Please enter it manually or check browser permissions.",
          });
          console.error("Geolocation error:", error);
        }
      );
    } else {
      toast({
        variant: "destructive",
        title: "Geolocation Not Supported",
        description: "Your browser does not support geolocation.",
      });
    }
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
            <CardTitle>{t.pageTitle}</CardTitle>
            <CardDescription>{t.pageDescription}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
               <div className="space-y-2">
                <Label htmlFor="language">{t.voiceInputLanguage}</Label>
                <Select value={selectedLang} onValueChange={setSelectedLang}>
                  <SelectTrigger id="language">
                    <SelectValue placeholder="Select language" />
                  </SelectTrigger>
                  <SelectContent>
                    {indianLanguages.map(lang => (
                      <SelectItem key={lang.value} value={lang.value}>{lang.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                 <CardDescription>{t.languageHint}</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">{t.fullName}</Label>
                <div className="relative">
                  <Input 
                    id="name" 
                    name="name" 
                    placeholder={t.fullNamePlaceholder}
                    required 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pr-10"
                  />
                  <Button type="button" variant={isListening === 'name' ? "destructive" : "ghost"} size="icon" className="absolute top-1 right-1 h-8 w-8" onClick={() => handleMicClick('name')}>
                    {isListening === 'name' || isTranslating === 'name' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="issue-type">{t.issueType}</Label>
                <div className="relative">
                  <Select name="issue-type" required value={issueType} onValueChange={setIssueType}>
                    <SelectTrigger id="issue-type">
                      <SelectValue placeholder={t.issueTypePlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Water Supply">{t.waterSupply}</SelectItem>
                      <SelectItem value="Electricity">{t.electricity}</SelectItem>
                      <SelectItem value="Roads">{t.roads}</SelectItem>
                      <SelectItem value="Waste Management">{t.wasteManagement}</SelectItem>
                      <SelectItem value="Other">{t.other}</SelectItem>
                    </SelectContent>
                  </Select>
                   <Button type="button" variant={isListening === 'issueType' ? "destructive" : "ghost"} size="icon" className="absolute top-1 right-10 h-8 w-8" onClick={() => handleMicClick('issueType')}>
                    {isListening === 'issueType' || isTranslating === 'issueType' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              {activeEmergencyContact && (
                <Alert>
                  <Phone className="h-4 w-4" />
                  <AlertTitle>{t.emergencyContactForIssue}</AlertTitle>
                  <AlertDescription>
                    {t.emergencyContactInfo.replace('{department}', t[activeEmergencyContact.translationKey] || activeEmergencyContact.name)}: <strong>{activeEmergencyContact.phone}</strong>
                  </AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="description">{t.description}</Label>
                <div className="relative">
                  <Textarea 
                    id="description" 
                    name="description" 
                    placeholder={t.descriptionPlaceholder}
                    className="pr-10" 
                    required 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  <Button type="button" variant={isListening === 'description' ? "destructive" : "ghost"} size="icon" className="absolute top-2 right-2" onClick={() => handleMicClick('description')}>
                    {isListening === 'description' || isTranslating === 'description' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mic className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
                <div className="space-y-2">
                <Label>{t.priority}</Label>
                <RadioGroup
                  value={priority}
                  onValueChange={setPriority}
                  className="flex items-center space-x-4"
                  required
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Normal" id="normal" />
                    <Label htmlFor="normal" className="font-normal">{t.normal}</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Emergency" id="emergency" />
                    <Label htmlFor="emergency" className="font-normal">{t.emergency}</Label>
                  </div>
                </RadioGroup>
                <CardDescription>{t.priorityHint}</CardDescription>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">{t.location}</Label>
                <div className="relative">
                  <Input 
                    id="location" 
                    name="location" 
                    placeholder={t.locationPlaceholder} 
                    className="pr-10" 
                    required 
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                  <Button type="button" variant="ghost" size="icon" className="absolute top-1 right-1 h-8 w-8" onClick={handleLocationClick}>
                    {isFetchingLocation ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                  </Button>
                </div>
                 <div className="h-64 bg-muted rounded-md mt-2 flex items-center justify-center">
                   {location ? (
                    <p className="text-muted-foreground">{t.locationCaptured.replace('{location}', location)}</p>
                   ) : (
                    <p className="text-muted-foreground">{t.mapPlaceholder}</p>
                   )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="photo">{t.uploadPhoto}</Label>
                {photoPreview ? (
                  <div className="relative">
                    <Image src={photoPreview} alt="Preview" width={500} height={300} className="rounded-md object-cover w-full h-auto max-h-64" />
                     <Button type="button" variant="destructive" size="icon" className="absolute top-2 right-2 h-7 w-7" onClick={handleRemovePhoto}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : showCamera ? (
                   <div className="space-y-2">
                     <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
                     {hasCameraPermission === false && (
                        <Alert variant="destructive">
                            <AlertTitle>Camera Access Denied</AlertTitle>
                            <AlertDescription>
                                Please allow camera access in your browser settings to use this feature.
                            </AlertDescription>
                        </Alert>
                     )}
                     <div className="flex gap-2 justify-center">
                        <Button type="button" onClick={handleTakePhoto} disabled={hasCameraPermission !== true}>
                            <Camera className="mr-2 h-4 w-4"/>
                            Take Photo
                        </Button>
                        <Button type="button" variant="ghost" onClick={handleCameraClick}>
                            Cancel
                        </Button>
                     </div>
                   </div>
                ) : (
                  <div className="relative border-2 border-dashed border-muted-foreground/50 rounded-lg p-6 flex flex-col items-center justify-center text-center">
                    <Upload className="w-8 h-8 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-2">{t.uploadHint}</p>
                    <p className="text-xs text-muted-foreground mt-1">{t.fileTypes}</p>
                    <Input id="photo" type="file" accept="image/png, image/jpeg, image/gif" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handlePhotoChange} />
                     <Button type="button" variant="outline" size="sm" className="absolute bottom-4" onClick={handleCameraClick}>
                        <Camera className="mr-2 h-4 w-4"/>
                        Use Camera
                    </Button>
                  </div>
                )}
                 <canvas ref={canvasRef} className="hidden" />
              </div>
              <Button type="submit" className="w-full" disabled={!!isTranslating || isFetchingLocation}>
                {isTranslating ? t.submitButtonTranslating : isFetchingLocation ? t.submitButtonFetchingLocation : t.submitButton}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

    