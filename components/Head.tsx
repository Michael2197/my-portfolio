import Head from 'next/head';

interface CustomHeadProps {
  title: string;
}

const CustomHead = ({ title }: CustomHeadProps) => {
  return (
    <Head>
      <title>{title}</title>
      <meta
        name="description"
        content="Michael Milad is a frontend React developer building modern, responsive websites and applications"
      />
      <meta
        name="keywords"
        content="michael milad, frontend developer, react developer, next.js developer, web developer portfolio, frontend react developer egypt"
      />
      <meta property="og:title" content="Michael Milad's Portfolio" />
      <meta
        property="og:description"
        content="Frontend React developer building websites that you'd like to use."
      />
      <meta property="og:image" content="/og/og-image.png" />
      <meta property="og:url" content="https://my-portfolio-omega-six-92.vercel.app" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
};

export default CustomHead;

CustomHead.defaultProps = {
  title: 'Michael Milad',
};
