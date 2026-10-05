import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="eyebrow justify-center mb-6">Error 404</div>
        <h1 className="text-hero text-7xl md:text-8xl text-foreground">Off script.</h1>
        <p className="mt-6 text-sm text-muted-foreground max-w-sm mx-auto">
          The page you're looking for isn't part of this campaign.
        </p>
        <div className="mt-10">
          <Link to="/" className="btn-luxe">Return home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-hero text-4xl text-foreground">Something broke on set.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Try again, or head back to the studio.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-luxe">Try again</button>
          <a href="/" className="btn-ghost-luxe">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Upscale Creators — Influence That Moves Culture" },
      { name: "description", content: "India's next-generation creator agency. We build campaigns that people actually remember — with premium creators, ambitious brands and cultural intent." },
      { name: "author", content: "Upscale Creators Co." },
      { name: "theme-color", content: "#050505" },
      { property: "og:title", content: "Upscale Creators — Influence That Moves Culture" },
      { property: "og:description", content: "India's next-generation creator agency. We build campaigns that people actually remember — with premium creators, ambitious brands and cultural intent." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Upscale Creators — Influence That Moves Culture" },
      { name: "twitter:description", content: "India's next-generation creator agency. We build campaigns that people actually remember — with premium creators, ambitious brands and cultural intent." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2dc2663f-456b-43d0-a5d5-2bbdcacdaa0e/id-preview-4f8f6745--4bab6255-b1b1-4cdc-ad4b-bf9dd5fc0b2f.lovable.app-1784378147333.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/2dc2663f-456b-43d0-a5d5-2bbdcacdaa0e/id-preview-4f8f6745--4bab6255-b1b1-4cdc-ad4b-bf9dd5fc0b2f.lovable.app-1784378147333.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Upscale Creators Co.",
          url: "https://upscalecreatorsco.lovable.app/",
          logo: "https://upscalecreatorsco.lovable.app/favicon.png",
          description: "India's next-generation creator agency — influencer marketing, UGC production and talent representation.",
          areaServed: "IN",
          address: { "@type": "PostalAddress", addressCountry: "IN", addressLocality: "Agra" },
        }),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <Toaster theme="dark" position="bottom-right" richColors />
    </QueryClientProvider>
  );
}
