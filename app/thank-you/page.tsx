import Header from "@/components/Header";

const whatsappUrl =
  process.env.NEXT_PUBLIC_WHATSAPP_URL ??
  "https://wa.me/97798XXXXXXXX?text=Hi%20Dharmendra,%20I%20just%20booked%20my%20free%20AI%20marketing%20consultation.%20Looking%20forward%20to%20speaking%20with%20you.";

export default function ThankYouPage() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="surface-card rounded-[2rem] p-6 sm:p-8 lg:p-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-accent">
              Request received
            </p>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-text sm:text-5xl">
              Thank You! Your Free AI Marketing Consultation Request Has Been
              Received.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              You're one step closer to getting a customized AI marketing plan
              for your business.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                Watch this before your consultation
              </p>
              <h2 className="font-heading mt-3 text-2xl font-semibold text-text sm:text-3xl">
                Watch This Before Your Free AI Marketing Consultation
              </h2>
              <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-primary/10">
                <div className="flex min-h-[280px] items-center justify-center p-6 sm:min-h-[340px]">
                  <div className="text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary text-white shadow-glow">
                      <span className="text-2xl">Play</span>
                    </div>
                    <p className="mt-5 text-base font-medium text-slate-700">
                      Embed your video here
                    </p>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                      This space is ready for your short explanation video about
                      the consultation and how to get the most value from it.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  What happens next
                </p>
                <ol className="mt-5 space-y-4">
                  {[
                    "Watch the video above.",
                    "Check your email for your consultation details.",
                    "Join the consultation at your scheduled time.",
                    "Receive your personalized AI marketing plan and discover practical opportunities to grow your business."
                  ].map((step, index) => (
                    <li key={step} className="flex gap-4 text-slate-700">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                        {index + 1}
                      </span>
                      <span className="text-base leading-7">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Have a question?
                </p>
                <p className="mt-4 text-base leading-7 text-slate-600">
                  If you have any questions before our consultation or would like
                  to share more about your business, send me a WhatsApp message.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring mt-6 inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-6 py-4 text-base font-semibold text-white shadow-glow transition duration-200 hover:-translate-y-0.5 hover:bg-[#1d4ed8]"
                >
                  Chat with Me on WhatsApp
                </a>
                <p className="mt-3 text-sm text-slate-500">
                  Replace the sample WhatsApp number in the code with your real
                  number when you are ready to publish.
                </p>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-3xl text-center">
            <p className="text-base leading-7 text-slate-600">
              Before we speak, please watch this short video. It explains why many
              businesses struggle to generate consistent leads, the common
              marketing mistakes that waste time and money, how AI can help
              attract more qualified customers, what we'll cover during your free
              consultation, and how to get the most value from our call.
            </p>
            <p className="mt-5 text-base font-semibold text-text">
              I look forward to speaking with you and helping you discover how AI
              can support your business growth.
            </p>
            <p className="mt-2 text-base font-semibold text-primary">
              See you on the consultation call.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
