# Deploy PackAccord on Vercel

1. In Vercel, choose Add New → Project. Connect GitHub and import PrajaktaAdlytica/packaccord.
2. Keep root directory at repository root (`.`). Framework: Vite.
3. Build command: `npm run build`. Output directory: `dist/client`. Install command: `npm ci`.
4. No environment variables are required for this frontend demo. Click Deploy.
5. Verify homepage, `/products/proofmap`, `/demo/proofmap?case=DE700`, `/request-pilot`, `/favicon.svg` and `/brand/mark-color.svg`. Refresh a deep link to confirm SPA routing.
6. For a custom domain, open Project Settings → Domains, add the domain and copy the exact DNS records Vercel supplies into your DNS provider.

The included vercel.json supplies build/output settings, SPA rewrites and response headers. Git pushes to the production branch trigger new deployments after connection.

This is a frontend concept: forms create local drafts, authentication is a demo entry, and AI analysis is simulated. There are no backend secrets to configure.

References: https://vercel.com/docs/git/vercel-for-github and https://vercel.com/docs/frameworks/frontend/vite
