import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="col-span-12 lg:col-span-4">
      <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 h-full flex flex-col">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
          // CONTACT
        </p>
        <h2 className="mt-4 text-2xl font-bold text-white">Let's Connect</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Open to new projects and collaborations.
        </p>
        <div className="mt-8 flex-grow flex flex-col justify-end">
          <div className="space-y-4">
            <input
              className="w-full bg-zinc-950 border border-zinc-800 text-white text-sm px-4 py-3 focus:ring-1 focus:ring-white focus:outline-none"
              placeholder="Your Email Address"
              type="email"
            />
            <textarea
              className="w-full bg-zinc-950 border border-zinc-800 text-white text-sm px-4 py-3 focus:ring-1 focus:ring-white focus:outline-none resize-none"
              placeholder="Your Message"
              rows={4}
            />
            <button
              className="w-full bg-white text-zinc-950 text-sm font-bold py-3 hover:bg-opacity-90 transition-colors"
              onClick={() => alert("Form submitted!")}
            >
              Send Message
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
