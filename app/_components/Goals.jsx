function Goals() {
  const goals = ["Reflect", "Document", "Grow", "Connect"];

  return (
    <section className="goals container" aria-labelledby="goals-title">
      <div className="goals__intro">
        <div className="section-header">
          <h6>What do I want?</h6>
          <h2 id="goals-title">My goals</h2>
        </div>
        <div className="about-text">
          <p>Like I said before, this is not a blog, it is a journal. It is everything you don’t get to see in my portfolio or any serious project I build.</p>
          <p>The goal is simple, it is to reflect, to document, to grow, and to connect with people who share similar thoughts but either struggle to express them or don’t know how to put them into words.</p>
        </div>
      </div>
      <ol className="goals__list">
        {goals.map((goal, index) => (
          <li key={goal}><span>0{index + 1}</span><h3>{goal}</h3></li>
        ))}
      </ol>
      <p className="goals__closing">This is me being intentional with the things that live in my head. No pressure, no performance, just presence. If something here makes you think, or smile, or pause for a second, then the goal is being achieved.</p>
    </section>
  );
}

export default Goals;
