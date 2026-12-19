const cards = [
  {
    title: "Liz looks for the why.",
    body: "Liz starts with your routine, your history and what you want, so the plan is built around what's behind how you feel, not a guess.",
  },
  {
    title: "A plan that's yours.",
    body: "No generic list. Your next steps fit your week and your goals, and Liz adjusts them with you.",
  },
  {
    title: "One person who knows your story.",
    body: "You work one on one with Liz from your first conversation, so you're never starting over with someone new.",
  },
] as const;

export function WhyThisWorks({
  className = "",
  embedded = false,
}: {
  className?: string;
  embedded?: boolean;
}) {
  const cardsList = (
    <>
      <h2 className="font-serif text-3xl leading-tight tracking-[-0.02em] lg:text-4xl">Why this works</h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-3 lg:mt-5">
        {cards.map((card) => (
          <li key={card.title} className="rounded-card border border-line bg-paper p-4 lg:p-5">
            <h3 className="font-serif text-2xl leading-tight">{card.title}</h3>
            <p className="mt-2 text-sm leading-snug text-muted lg:text-base">{card.body}</p>
          </li>
        ))}
      </ul>
    </>
  );

  if (embedded) {
    return <section className={className}>{cardsList}</section>;
  }

  return (
    <section className={className}>
      <div className="mx-auto w-full max-w-[70rem] px-5 py-8 sm:px-8 lg:py-16">{cardsList}</div>
    </section>
  );
}
