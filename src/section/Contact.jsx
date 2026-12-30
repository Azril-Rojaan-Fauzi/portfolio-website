import {
  ArrowUp,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  SquareArrowOutUpRight,
} from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = "azrilrojaan@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const contacts = [
    {
      href: "https://github.com/Azril-Rojaan-Fauzi",
      title: "GitHub",
      handle: "@Azril-Rojaan-Fauzi",
      icon: Github,
    },
    {
      href: "https://www.linkedin.com/in/azril-rojaan-fauzi-199a632a9/",
      title: "LinkedIn",
      handle: "Azril Rojaan Fauzi",
      icon: Linkedin,
    },
    {
      href: "https://www.instagram.com/azrilrojan/",
      title: "Instagram",
      handle: "@azrilrojan",
      icon: Instagram,
    },
  ];

  return (
    <section className="c-space relative mt-20 pb-10 md:mt-30" id="contact">
      {/* Retro Window / Quest Box */}
      <div className="from-midnight to-navy mx-auto max-w-4xl border border-white/10 bg-gradient-to-l">
        {/* Window Top Bar */}
        <div className="bg-primary/60 flex items-center justify-between border-b border-white/10 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="bg-coral inline-block size-2.5" />
            <span className="bg-sand inline-block size-2.5" />
            <span className="bg-mint inline-block size-2.5" />
            <span className="ml-2 text-xs tracking-wider text-neutral-400">
              contact.exe
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-neutral-300">
            <span className="bg-mint inline-block size-2 animate-pulse" />
            <span>ONLINE · UTC+7</span>
          </div>
        </div>

        {/* Window Body */}
        <div className="p-6 sm:p-10">
          <div className="flex flex-col gap-2 text-center sm:text-left">
            <p className="text-sand text-xs tracking-widest uppercase">
              Open for Collaborations & Projects
            </p>
            <h2 className="text-heading">Let&apos;s Work Together</h2>
            <p className="subtext max-w-xl">
              Feel free to reach out for collaborations, freelance projects, or
              just a friendly chat.
            </p>
          </div>

          {/* 2x2 Direct Contact & Social Grid */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Email Quick-Copy Card */}
            <button
              type="button"
              onClick={copyEmail}
              className="bg-primary/50 hover:bg-storm/60 group flex cursor-pointer items-center justify-between border border-white/10 p-4 text-left duration-200 hover:-translate-y-1 hover:border-white/25"
            >
              <div className="flex items-center gap-3.5">
                <div className="bg-midnight flex size-10 items-center justify-center border border-white/10">
                  <Mail className="text-sand size-5" />
                </div>
                <div>
                  <p className="text-base text-white">
                    {copied ? "Email Copied!" : "Email"}
                  </p>
                  <p className="text-xs text-neutral-400">{email}</p>
                </div>
              </div>
              {copied ? (
                <Check className="text-mint size-4 shrink-0" />
              ) : (
                <Copy className="size-4 shrink-0 text-neutral-400 transition-colors group-hover:text-white" />
              )}
            </button>

            {/* Social Cards */}
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.title}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary/50 hover:bg-storm/60 group flex items-center justify-between border border-white/10 p-4 duration-200 hover:-translate-y-1 hover:border-white/25"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="bg-midnight flex size-10 items-center justify-center border border-white/10">
                      <Icon className="text-sand size-5" />
                    </div>
                    <div>
                      <p className="text-base text-white">{contact.title}</p>
                      <p className="text-xs text-neutral-400">
                        {contact.handle}
                      </p>
                    </div>
                  </div>
                  <SquareArrowOutUpRight className="size-4 shrink-0 text-neutral-400 transition-colors group-hover:text-white" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Compact Footer */}
      <div className="mt-16 h-[1px] w-full bg-gradient-to-r from-transparent via-neutral-700 to-transparent" />
      <footer className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-neutral-400 sm:flex-row">
        <p>© 2026 Azril Rojaan. Built with React &amp; Tailwind CSS.</p>
        <button
          type="button"
          onClick={scrollToTop}
          className="hover-animation flex cursor-pointer items-center gap-1.5 text-neutral-300 hover:text-white"
        >
          Back to Top
          <ArrowUp className="size-4" />
        </button>
      </footer>
    </section>
  );
};

export default Contact;
