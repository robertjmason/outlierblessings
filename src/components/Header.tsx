import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import logo from "../assets/logo.png";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const handleCollectionClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === "/") {
      document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#collection");
    }
    setMobileNavOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={logo} alt="Outlier Blessings" className="h-16 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="link-elegant text-sm uppercase">
              Home
            </Link>
            <a href="/#collection" onClick={handleCollectionClick} className="link-elegant text-sm uppercase">
              Collection
            </a>
            <Link to="/about-the-artist" className="link-elegant text-sm uppercase">
              About the Artists
            </Link>
          </div>

          <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="md:hidden">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <SheetDescription className="sr-only">Navigate to the main pages of the site.</SheetDescription>
              <nav className="mt-10 flex flex-col gap-6">
                <SheetClose asChild>
                  <Link to="/" className="link-elegant text-sm uppercase">
                    Home
                  </Link>
                </SheetClose>
                <SheetClose asChild>
                  <a href="/#collection" onClick={handleCollectionClick} className="link-elegant text-sm uppercase">
                    Collection
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <Link to="/about-the-artist" className="link-elegant text-sm uppercase">
                    About the Artists
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </nav>
      </div>
    </header>
  );
};

export default Header;
