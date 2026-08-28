const departures = [
  { time: "05:30", item: "First coffee", note: "Espresso · long black · batch" },
  { time: "06:00", item: "Breakfast run", note: "Egg rolls · toasties · pastries" },
  { time: "11:30", item: "Lunch service", note: "Fresh sandwiches · sweet bites" }
];

export default function HomePage() {
  return (
    <main>
      <header className="header">
        <a className="logo" href="#top">Seora<span> Café</span></a>
        <p>Unit 1/222 Coward St<br />Mascot NSW 2020</p>
        <nav className="header-nav" aria-label="Primary navigation"><a href="/menu">Menu</a><a href="/find-us">Find us <span aria-hidden="true">→</span></a></nav>
      </header>
      <section className="hero" id="top">
        <div className="hero-intro"><p className="eyebrow">Open before the city is</p><h1>Coffee<br />for the <i>onward.</i></h1><p className="copy">An early-opening local café for the people headed somewhere—and the ones happy to stay awhile.</p><a className="primary-cta" href="#menu">See today’s menu <span aria-hidden="true">↘</span></a></div>
        <div className="departure-board" aria-label="Today at Seora">
          <div className="board-head"><span>Seora / today</span><span>Now serving</span></div>
          {departures.map((departure) => <div className="departure" key={departure.time}><time>{departure.time}</time><div><strong>{departure.item}</strong><small>{departure.note}</small></div><span className="arrow" aria-hidden="true">↗</span></div>)}
          <div className="board-foot"><span>Walk-ins welcome</span><span>Order ahead available</span></div>
        </div>
      </section>
      <section className="split" id="menu">
        <div className="orange-panel"><p className="eyebrow">The familiar order</p><h2>Good things,<br />done daily.</h2><div className="ticket" aria-label="Featured order"><span>SEORA / 01</span><strong>Flat white<br />+ toastie</strong><b>$20 lunch combo</b></div></div>
        <div className="green-panel"><div className="sun" aria-hidden="true"></div><p className="big-note">No rushing<br />necessary.</p><p className="small-note">Specialty Paradox Coffee Roasters’ Poker Face blend, fresh café favourites, and an outdoor table for you and your dog.</p></div>
      </section>
      <footer id="visit"><div><span className="eyebrow">Opening hours</span><p>Mon–Fri&nbsp;&nbsp; 5:30am–3pm<br />Sat–Sun&nbsp;&nbsp; 6:30am–1pm</p></div><div className="footer-mark">Good mornings<br />start here.</div><a href="/find-us">Directions →</a></footer>
    </main>
  );
}
