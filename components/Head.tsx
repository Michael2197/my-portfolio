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
        content="Michael Milad is an avid full stack web developer building websites and applications you'd love to use"
      />
      <meta
        name="keywords"
        content="michael ranganath, michael, ranganath, web developer portfolio, michael web developer, michael developer, mern stack, michael ranganath portfolio, vscode-portfolio"
      />
      <meta property="og:title" content="Michael Milad's Portfolio" />
      <meta
        property="og:description"
        content="Frontend React developer building websites that you'd like to use."
      />
     
    </Head>
  );
};

export default CustomHead;

CustomHead.defaultProps = {
  title: 'Michael Milad',
};
