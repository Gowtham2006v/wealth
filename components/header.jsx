import { SignInButton, UserButton } from "@clerk/nextjs"; 
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, PenBox } from "lucide-react";
import { checkUser } from "@/lib/checkUser";

const Header = async () => {
  // 1. We get the user from the database/server directly
  const user = await checkUser();

  return (
    <div className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/">
          <Image 
            src="/name logo.jpeg" 
            alt="logo" 
            height={60} 
            width={200} 
            className="h-12 w-auto object-contain"
            priority 
          />
        </Link>

        <div className="flex items-center space-x-4">
          {/* 2. Instead of 'isSignedIn', we check if 'user' exists */}
          {user ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline" className="flex items-center gap-2">
                  <LayoutDashboard size={18} />
                  <span className="hidden md:inline">Dashboard</span>
                </Button>
              </Link>

              <Link href="/transaction/create">
                <Button className="flex items-center gap-2">
                  <PenBox size={18} />
                  <span className="hidden md:inline">Add transaction</span>
                </Button>
              </Link>
              
              <UserButton 
                afterSignOutUrl="/" 
                appearance={{
                  elements: {
                    avatarBox: "w-10 h-10",
                  },
                }} 
              />
            </>
          ) : (
            <SignInButton mode="modal">
              <Button>Login</Button>
            </SignInButton>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Header;