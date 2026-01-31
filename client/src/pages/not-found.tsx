import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FDFBF7] p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
          <AlertTriangle size={40} />
        </div>
        
        <h1 className="font-serif text-4xl font-bold text-foreground">Page Not Found</h1>
        <p className="text-muted-foreground leading-relaxed">
          The page you are looking for doesn't exist or has been moved. 
          Let's get you back to a place of calm.
        </p>

        <Link href="/">
          <Button size="lg" className="w-full bg-primary hover:bg-primary/90 text-white rounded-full">
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
