import { HttpError, type PageProps } from "fresh";
import type { State } from "@/utils/state.ts";
import Header from "@/components/Header/Header.tsx";
import Footer from "@/components/Footer/Footer.tsx";
import NotFound from "@/components/NotFound/NotFound.tsx";
import SectionEyebrow from "@/components/SectionEyebrow/SectionEyebrow.tsx";
import styles from "./_error.module.css";

export default function ErrorPage({ error }: PageProps<unknown, State>) {
  const status = error instanceof HttpError ? error.status : 500;

  if (status === 404) {
    return (
      <>
        <Header active="" />
        <main
          id="main"
          class={`${styles.main} ${styles.notFound}`}
          data-error-page
        >
          <NotFound />
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header active="" />
      <main id="main" class={styles.main} data-error-page>
        <SectionEyebrow
          num={String(status)}
          label="Error"
          align="baseline"
          labelStrong
          class={styles.eyebrow}
        />
        <h1 class={styles.title}>
          Something went wrong.
        </h1>
        <p class={styles.lede}>
          The page you were after isn't here. The rest of the site is one link
          away.
        </p>
        <a class={styles.home} href="/">
          Back to home
        </a>
      </main>
      <Footer />
    </>
  );
}
