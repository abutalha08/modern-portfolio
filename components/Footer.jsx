import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/40 bg-background/30 backdrop-blur-md">
      <div className="container mx-auto px-6 md:px-12 py-8 flex flex-col items-center justify-center gap-4">
        
        <div className="flex items-center gap-6">
          <a href="#" aria-label="GitHub" className="text-foreground/60 hover:text-primary transition-colors duration-300">
            <FaGithub className="w-5 h-5" />
          </a>
          <a href="#" aria-label="LinkedIn" className="text-foreground/60 hover:text-primary transition-colors duration-300">
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a href="#" aria-label="Twitter" className="text-foreground/60 hover:text-primary transition-colors duration-300">
            <FaTwitter className="w-5 h-5" />
          </a>
        </div>

        <p className="text-sm text-foreground/60 text-center">
          &copy; 2026 Md. Abu Talha Taufique. All rights reserved.
        </p>

      </div>
    </footer>
  );
}
