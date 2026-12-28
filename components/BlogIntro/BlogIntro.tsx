import styles from "./BlogIntro.module.css";

interface BlogIntroProps {
  variant?: "listing" | "band";
}

const VARIANT_CLASS = {
  band: "port-foot-copy",
  listing: styles.listing,
};

export default function BlogIntro({ variant = "listing" }: BlogIntroProps) {
  return (
    <p class={VARIANT_CLASS[variant]}>
      This is my{" "}
      <strong>little corner of the internet</strong>, where I talk about
      writing, technology, and other topics that interest me. Sometimes, I write
      about technical topics to understand them better. In other words, I’m just
      trying to follow Confucius’ advice: “I hear and I forget. I see and I
      remember. I do and I understand.”
    </p>
  );
}
