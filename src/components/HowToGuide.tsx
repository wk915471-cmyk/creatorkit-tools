export function HowToGuide({ title, body }: { title: string; body: string }) {
  const paragraphs = body.split(/\n\n+/);

  return (
    <article className="mt-14">
      <h2 className="text-2xl font-semibold tracking-tight text-white">{title}</h2>
      <div className="prose-invert mt-5 max-w-none space-y-4 text-[15px] leading-7 text-zinc-300">
        {paragraphs.map((paragraph, index) => {
          const isHeading = index === 0 && paragraph.length < 140;
          if (isHeading) {
            return (
              <h3 key={index} className="text-lg font-semibold text-white">
                {paragraph}
              </h3>
            );
          }
          return <p key={index}>{paragraph}</p>;
        })}
      </div>
    </article>
  );
}
