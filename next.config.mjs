import { withContentCollections } from "@content-collections/next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/nucliweb/**",
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: "/informe-ejemplo",
        destination: "/informe-ejemplo.html",
      },
      {
        source: "/sample-report",
        destination: "/sample-report.html",
      },
      {
        source: "/insights",
        destination: "https://perfreviews-insights.vercel.app/insights",
      },
      {
        source: "/insights/:path*",
        destination: "https://perfreviews-insights.vercel.app/insights/:path*",
      },
      {
        source: "/shared/:path*",
        destination: "https://perf-profile-field-guide.vercel.app/shared/:path*",
      },
      {
        source: "/profile-guide",
        destination: "https://perf-profile-field-guide.vercel.app/profile-guide",
      },
      {
        source: "/profile-guide/:path*",
        destination: "https://perf-profile-field-guide.vercel.app/profile-guide/:path*",
      },
      {
        source: "/image-guide",
        destination: "https://perf-profile-field-guide.vercel.app/image-guide",
      },
      {
        source: "/image-guide/:path*",
        destination: "https://perf-profile-field-guide.vercel.app/image-guide/:path*",
      },
      {
        source: "/es/profile-guide",
        destination: "https://perf-profile-field-guide.vercel.app/es/profile-guide",
      },
      {
        source: "/es/profile-guide/:path*",
        destination: "https://perf-profile-field-guide.vercel.app/es/profile-guide/:path*",
      },
      {
        source: "/es/image-guide",
        destination: "https://perf-profile-field-guide.vercel.app/es/image-guide",
      },
      {
        source: "/es/image-guide/:path*",
        destination: "https://perf-profile-field-guide.vercel.app/es/image-guide/:path*",
      },
      {
        source: "/har-trace-viewer",
        destination: "https://har-trace-viewer-web.vercel.app/har-trace-viewer",
      },
      {
        source: "/har-trace-viewer/:path*",
        destination: "https://har-trace-viewer-web.vercel.app/har-trace-viewer/:path*",
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/reviews/1.1-mediamarkt.es",
        destination: "/reviews/mediamarkt",
        permanent: true,
      },
      {
        source: "/reviews/1.2-elcorteingles.es",
        destination: "/reviews/elcorteingles",
        permanent: true,
      },
      {
        source: "/reviews/1.3-zara.com",
        destination: "/reviews/zara",
        permanent: true,
      },
      {
        source: "/reviews/1.4-smashingmagazine.com",
        destination: "/reviews/smashingmagazine",
        permanent: true,
      },
      {
        source: "/reviews/1.5-renfe.com",
        destination: "/reviews/renfe",
        permanent: true,
      },
      {
        source: "/reviews/1.6-escuela.it",
        destination: "/reviews/escuelait",
        permanent: true,
      },
    ];
  },
};

export default withContentCollections(withNextIntl(nextConfig));
