type TextButtonProps = {
  text: string;
  onClick: () => void;
};

export const TextButton = ({ text, onClick }: TextButtonProps) => {
  return (
    <button
      className="text-accent bg-transparent border-none cursor-pointer hover:underline max-w-fit py-2"
      onClick={onClick}
    >
      {text}
    </button>
  );
};
