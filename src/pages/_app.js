import Layout from "@/components/Layout";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect } from "react";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  
  if (Component.getLayout) {
    return Component.getLayout(<Component {...pageProps} />);
  }


  return (
    <Layout>
      <Component {...pageProps} />
    </Layout>
  );
}