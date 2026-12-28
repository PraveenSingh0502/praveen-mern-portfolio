import { useEffect, useState } from 'react';

const TypingEffect = ({
  words = ['MERN Stack Developer'],
  typingSpeed = 80,
  deletingSpeed = 45,
  pauseDuration = 1800,
}) => {
  const safeWords = words?.length ? words : ['MERN Stack Developer'];
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = safeWords[wordIndex % safeWords.length];
    let timeoutId;

    if (!isDeleting && text === currentWord) {
      timeoutId = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % safeWords.length);
    } else {
      timeoutId = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.substring(0, prev.length - 1)
              : currentWord.substring(0, prev.length + 1)
          );
        },
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeoutId);
  }, [text, isDeleting, wordIndex, safeWords, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className="inline-flex items-center font-mono text-cyan-300">
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.15em] w-[2.5px] rounded-full bg-cyan-400 animate-blink"
      />
    </span>
  );
};

export default TypingEffect;
