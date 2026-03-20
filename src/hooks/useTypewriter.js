import { useEffect, useState } from "react";

const useTypewriter = (words, speed = 90, eraseSpeed = 60, pause = 1200) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const currentWord = words[wordIndex] || "";

  useEffect(() => {
    if (!words.length) return undefined;

    const tick = () => {
      if (!isDeleting && cursor < currentWord.length) {
        setCursor((prev) => prev + 1);
        return;
      }

      if (isDeleting && cursor > 0) {
        setCursor((prev) => prev - 1);
        return;
      }

      if (!isDeleting && cursor === currentWord.length) {
        setIsDeleting(true);
        return;
      }

      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    };

    const timeout = setTimeout(
      tick,
      !isDeleting && cursor === currentWord.length
        ? pause
        : isDeleting
          ? eraseSpeed
          : speed
    );

    return () => clearTimeout(timeout);
  }, [cursor, currentWord.length, eraseSpeed, isDeleting, pause, speed, words.length]);

  return `${currentWord.slice(0, cursor)}${cursor % 2 ? "" : "|"}`;
};

export default useTypewriter;
