
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default async function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <div className="mb-8">
        <Image 
          src="/images/logo.png"
          alt="LamalUX Logo"
          width={300}
          height={150}
          priority
        />
      </div>
      
      <Link href="/new">
        <Button className="px-8 py-6 text-lg font-medium bg-blue-600 hover:bg-blue-700">
          Start
        </Button>
      </Link>
    </div>
  );
}