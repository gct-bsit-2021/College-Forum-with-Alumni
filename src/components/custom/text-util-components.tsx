interface headingAndParagraphProps {
  className?: string;
  fontWeight?: string;
  textSize?: string;
  text: string;
}

export const Heading = ({
  className,
  fontWeight,
  textSize,
  text,
}: headingAndParagraphProps) => {
  return (
    <h3
      className={`dark:text-white ${className} ${
        textSize ? textSize : "text-3xl md:text-4xl lg:text-5xl"
      }  ${fontWeight ? fontWeight : "font-semibold"}`}
    >
      {text}
    </h3>
  );
};

export const Paragraph = ({
  className,
  fontWeight,
  textSize,
  text,
}: headingAndParagraphProps) => {
  return (
    <h3
      className={`dark:text-white text-gray-800 ${className} ${
        textSize ? textSize : "text-sm sm:text-base md:text-lg lg:text-xl"
      }  ${fontWeight && fontWeight}`}
    >
      {text}
    </h3>
  );
};
