import clsx from "clsx";
import { useActionState } from "react";

export default function Contact() {
  async function sendMessage(_, formData) {
    const email = formData.get("email");
    const message = formData.get("message");

    if (!email || !message) {
      return { status: "error", message: "Plase fill all fields" };
    }

    await new Promise((r) => setTimeout(r, 1200));
    return { status: "success", message: "Message sent successfully!" };
  }

  const [state, formAction, isPending] = useActionState(sendMessage, {
    status: "idle",
    message: "",
  });
  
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
        <form
          action={formAction}
          className="mt-8 flex-grow flex flex-col justify-end"
        >
          <div className="space-y-4">
            <input
              type="email"
              name="email"
              className="w-full bg-zinc-950 border border-zinc-800 text-white text-sm px-4 py-3 focus:ring-1 focus:ring-white focus:outline-none"
              placeholder="Your Email Address"
              disabled={isPending}
            />
            <textarea
              rows={4}
              name="message"
              className="w-full bg-zinc-950 border border-zinc-800 text-white text-sm px-4 py-3 focus:ring-1 focus:ring-white focus:outline-none resize-none"
              placeholder="Your Message"
              disabled={isPending}
            />
            {state.status !== "idle" && (
              <p
                className={clsx(
                  "text-sm",
                  state.status === "success" ? "text-green-500" : "text-red-500"
                )}
              >
                {state.message}
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-white text-zinc-950 text-sm font-bold py-3 hover:bg-opacity-90 transition-colors"
              disabled={isPending}
            >
              {isPending ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
