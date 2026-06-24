import Head from "next/head";
import { siteInfo } from "@/data/contact-info";

const SEO = ({ pageTitle, description }) => (
  <>
    <Head>
      <title>
        {pageTitle
          ? `${pageTitle} - ${siteInfo.companyName}`
          : `${siteInfo.companyName} | ${siteInfo.domain}`}
      </title>
      <meta httpEquiv="x-ua-compatible" content="ie=edge" />
      <meta name="description" content={description || siteInfo.tagline} />
      <meta property="og:site_name" content={siteInfo.companyName} />
      <meta property="og:title" content={pageTitle ? `${pageTitle} - ${siteInfo.companyName}` : siteInfo.companyName} />
      <meta property="og:description" content={description || siteInfo.tagline} />
      <meta property="og:url" content={siteInfo.siteUrl} />
      <meta name="robots" content="noindex, follow" />
      <meta
        name="viewport"
        content="width=device-width, initial-scale=1, shrink-to-fit=no"
      />
      <link rel="icon" href="/favicon.png" type="image/png" />
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="apple-touch-icon" href="/assets/img/logo/favicon-192.png" />
    </Head>
  </>
);

export default SEO;
