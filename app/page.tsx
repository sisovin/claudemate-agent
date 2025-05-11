import { getAuthorizationUrl, redirectIfAuthenticated } from "@/lib/auth";
import { Button } from "@/ui/button";
import Link from "next/link";

export default async function Home() {
  // Redirect if user is already logged in
  await redirectIfAuthenticated();

  // Get the OAuth URL for Google Sign-In
  const authUrl = await getAuthorizationUrl();

  return (
    <div className="flex min-h-screen flex-col">
      {" "}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary/90 rounded-full grid place-items-center">
              <span className="text-white font-bold">C</span>
            </div>
            <span className="font-semibold text-lg">ClaudeMate Agent</span>
          </a>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/sisovin/claudemate-agent"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full w-10 h-10 flex items-center justify-center hover:bg-muted transition-colors"
              aria-label="GitHub Repository"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 2C6.477 2 2 6.477 2 12C2 16.418 4.865 20.166 8.839 21.489C9.339 21.581 9.521 21.288 9.521 21.03C9.521 20.796 9.512 20.051 9.508 19.189C6.726 19.788 6.139 17.894 6.139 17.894C5.685 16.718 5.028 16.425 5.028 16.425C4.132 15.821 5.097 15.834 5.097 15.834C6.094 15.903 6.621 16.832 6.621 16.832C7.521 18.326 8.969 17.941 9.539 17.692C9.631 17.055 9.889 16.669 10.175 16.419C7.954 16.166 5.62 15.317 5.62 11.47C5.62 10.411 6.01 9.544 6.642 8.864C6.539 8.615 6.195 7.638 6.746 6.234C6.746 6.234 7.586 5.972 9.497 7.298C10.3 7.079 11.15 6.969 12 6.965C12.85 6.969 13.7 7.079 14.503 7.298C16.414 5.972 17.254 6.234 17.254 6.234C17.805 7.638 17.461 8.615 17.358 8.864C17.99 9.544 18.38 10.411 18.38 11.47C18.38 15.327 16.043 16.164 13.813 16.411C14.172 16.718 14.492 17.331 14.492 18.263C14.492 19.595 14.479 20.705 14.479 21.03C14.479 21.29 14.659 21.585 15.167 21.487C19.138 20.161 22 16.416 22 12C22 6.477 17.523 2 12 2Z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-background to-muted/30">
          <div className="container px-4 md:px-6">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm text-muted-foreground mb-2">
                  Powered by Claude 3.7 Sonnet
                </div>
                <div className="space-y-4">
                  <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-primary to-indigo-600 dark:from-primary dark:to-indigo-400">
                    Meet Your Claude Mate Agent
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed xl:text-2xl/relaxed">
                    Your intelligent AI assistant that helps with analysis,
                    email drafting, and more—all with a simple conversation.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    asChild
                    className="px-8 h-12 text-base font-medium rounded-full"
                    size="lg"
                  >
                    <Link href={authUrl}>Sign in with Google</Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="px-8 h-12 text-base font-medium rounded-full"
                    size="lg"
                    asChild
                  >
                    <a href="#features">Learn more</a>
                  </Button>
                </div>
              </div>
              <div className="relative rounded-2xl border bg-background p-2 shadow-lg transition-all md:block overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 opacity-50 blur-3xl -z-10 group-hover:opacity-70 transition-opacity"></div>
                <img
                  src="/chatbot-placeholder.svg"
                  alt="Claude Mate Agent Interface"
                  width={600}
                  height={400}
                  className="rounded-xl object-cover w-full aspect-video shadow-sm"
                />
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <Button
                asChild
                className="rounded-full px-8"
                variant="outline"
                size="lg"
              >
                <Link href={authUrl}>Get Started Now</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6" id="features">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-flex items-center justify-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary-foreground mb-2">
                  <span>Features</span>
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl md:text-4xl">
                  Everything you need
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed mx-auto">
                  Explore what Claude Mate Agent can do for you
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 py-12 md:grid-cols-3">
              <div className="group flex flex-col items-center space-y-4 rounded-xl border bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M4 11H20M4 11C2.89543 11 2 10.1046 2 9V5C2 3.89543 2.89543 3 4 3H20C21.1046 3 22 3.89543 22 5V9C22 10.1046 21.1046 11 20 11M4 11L4 19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V11M12 7H12.01"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Message Analysis</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Analyze messages for sentiment, key topics, and insights
                </p>
              </div>
              <div className="group flex flex-col items-center space-y-4 rounded-xl border bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 8L10.89 13.26C11.2187 13.4793 11.6049 13.5963 12 13.5963C12.3951 13.5963 12.7813 13.4793 13.11 13.26L21 8M5 19H19C20.1046 19 21 18.1046 21 17V7C21 5.89543 20.1046 5 19 5H5C3.89543 5 3 5.89543 3 7V17C3 18.1046 3.89543 19 5 19Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Email Writing</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Craft professional emails with just a few instructions
                </p>
              </div>
              <div className="group flex flex-col items-center space-y-4 rounded-xl border bg-background p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50">
                <div className="p-3 bg-primary/10 rounded-full text-primary">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 17L12 10M12 10L15 13M12 10L9 13M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold">Real-time Chat</h3>
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Communicate with your agent in real-time with instant
                  responses
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-3xl">
                Ready to streamline your work?
              </h2>
              <p className="max-w-[700px] text-muted-foreground mx-auto">
                Join Claude Mate Agent today and experience the power of AI
                assistance.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
                <Button asChild className="rounded-full px-8" size="lg">
                  <Link href={authUrl}>Sign in with Google</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
          {" "}
          <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-primary/90 rounded-full grid place-items-center">
                <span className="text-white font-bold text-xs">C</span>
              </div>
              <span className="text-sm font-medium">Claude Mate</span>
            </div>
            <p className="text-center text-sm text-muted-foreground md:text-left">
              © 2025 Claude Mate Agent. All rights reserved.
            </p>
          </div>
          <div className="flex gap-4">
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
