import { Github, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 border-t border-zinc-800">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-zinc-400">
          © 2025 FARDEE USENG. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a
            className="text-zinc-400 hover:text-white transition-colors"
            href="https://www.linkedin.com/in/fardee-useng"
            target="_blank"
          >
            <Linkedin size={20} />
          </a>
          <a
            className="text-zinc-400 hover:text-white transition-colors"
            href="https://github.com/FardeeUseng"
            target="_blank"
          >
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
