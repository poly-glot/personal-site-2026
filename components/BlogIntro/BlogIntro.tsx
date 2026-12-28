import styles from "./BlogIntro.module.css";

interface BlogIntroProps {
  tone?: "default" | "invert";
}

export default function BlogIntro({ tone = "default" }: BlogIntroProps) {
  return (
    <div class={`${styles.intro} ${styles[tone]}`}>
      <p>
        This is my little corner of the internet, where I talk about writing,
        technology, and other topics that interest me.
      </p>
      <p>
        Sometimes, I write about technical topics to understand them better. In
        other words, I’m just trying to follow Confucius’ advice: “I hear and I
        forget. I see and I remember. I do and I understand.”
      </p>
    </div>
  );
}
