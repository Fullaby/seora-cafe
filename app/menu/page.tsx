const menu = [
  { category: "Coffee", items: ["Espresso", "Long black", "Flat white", "Cold brew"] },
  { category: "Breakfast", items: ["Egg roll", "Toastie", "Fresh pastry", "Morning sweet bite"] },
  { category: "Lunch", items: ["Made-to-order sandwich", "Toastie of the day", "Seasonal salad", "Lunch combo"] }
];

const deliveryLinks = {
  uberEats: "https://www.ubereats.com/au/store/seora-cafe/vhauyzV5UWmJJYv2HOxtQQ?utm_campaign=CM2508147-search-free-nonbrand-google-pas_e_all_acq_Global&utm_medium=search-free-nonbrand&utm_source=google-pas&rwg_token=AE37R_iEa5trvhVBxWDJlqsQktY8tkTLtYT8oMsQpgk6RW4vwudPy9YTnOCigoLoveuVhcFc824MLYYtglmmAsLVmb3HlLp99Q%3D%3D",
  hungryPanda: "https://aus.hungrypanda.co/shop?shopId=188625728&brand=hungrypanda&channel_source=linkout&delivery_method=1&is_gfo=1&isRedirect=1&rwg_token=AE37R_grweqxd4Lcvg6xZ_BNjg_MWzFLGH-hZfcsYlV4usXgnFgUPOtmkeHL5X0qb1KiDv6i592vedQ_i8INy4iz401LhUvK9w%3D%3D"
};

export default function MenuPage() {
  return <main className="subpage"><header className="sub-header"><a className="small-logo" href="/">Seora</a><nav aria-label="Primary navigation"><a aria-current="page" href="/menu">Menu</a><a href="/find-us">Find us →</a></nav></header><section className="menu-hero"><p className="eyebrow">A good day, in order</p><h1>Made for<br />the <i>in-between.</i></h1><p>Fresh café favourites from the first coffee through lunch. Selection changes with the day—ask the team what’s on.</p></section><section className="menu-grid" aria-label="Seora menu">{menu.map((group, index) => <article key={group.category}><span>0{index + 1}</span><h2>{group.category}</h2><ul>{group.items.map((item) => <li key={item}>{item}<b>↗</b></li>)}</ul></article>)}</section><section className="delivery"><div><p className="eyebrow">Staying in?</p><h2>We’ll come to you.</h2></div><div className="delivery-links"><a href={deliveryLinks.uberEats} target="_blank" rel="noreferrer">Order with Uber Eats <span aria-hidden="true">↗</span></a><a href={deliveryLinks.hungryPanda} target="_blank" rel="noreferrer">Order with HungryPanda <span aria-hidden="true">↗</span></a></div></section><footer className="sub-footer"><a href="/find-us">Find a table →</a><span>Walk-ins welcome</span></footer></main>;
}
