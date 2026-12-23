import {
  IconCheck, IconLock, IconMessageCircle, IconSearch, IconShoppingBag, IconSparkles,
} from '@tabler/icons-react'

const IMG = '/brands/sellit/landing'

const DESIGNS = [
  { key: 'noir', name: 'Noir' },
  { key: 'ritual', name: 'Ritual' },
  { key: 'circuit', name: 'Circuit' },
  { key: 'press', name: 'Press' },
]

export function DesignWall() {
  return (
    <ul className="sv-wall">
      {DESIGNS.map(({ key, name }) => (
        <li key={key}>
          <img
            src={`${IMG}/design-${key}.webp`}
            width="720"
            height="1181"
            loading="lazy"
            alt={`The ${name} storefront design`}
          />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}

const PRODUCTS = [
  { img: 'dress', name: 'ლინის კაბა', price: '149.00 ₾' },
  { img: 'cardigan', name: 'შალის კარდიგანი', price: '189.00 ₾' },
  { img: 'bag-shot', name: 'ტყავის ჩანთა', price: '220.00 ₾' },
  { img: 'scarf', name: 'აბრეშუმის შარფი', price: '69.00 ₾' },
]

export function Storefront() {
  return (
    <div
      className="sv-browser"
      role="img"
      aria-label="A demo clothing shop built on Sellit: a split cover with a photo of a clothes rail, and four products under it"
    >
      <div className="sv-browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span><IconLock size={11} stroke={2.2} /> lile.sellit.ge</span>
      </div>
      <div className="sv-shop" aria-hidden="true" lang="ka">
        <div className="sv-shop-nav">
          <b>Lile Studio</b>
          <span className="sv-shop-links">
            <span>ახალი</span>
            <span>კაბები</span>
            <span>ტრიკოტაჟი</span>
            <span>აქსესუარები</span>
          </span>
          <span className="sv-shop-icons">
            <IconSearch stroke={1.8} />
            <IconShoppingBag stroke={1.8} />
          </span>
        </div>
        <div className="sv-shop-cover">
          <div>
            <p className="sv-shop-kicker">ახალი კოლექცია</p>
            <p className="sv-shop-title">ბუნებრივი ქსოვილები ყოველდღიურობისთვის</p>
            <span className="sv-shop-btn">კოლექციის ნახვა</span>
          </div>
          <img src={`${IMG}/shop-hero.webp`} width="1600" height="900" loading="lazy" alt="" />
        </div>
        <div className="sv-shop-grid">
          {PRODUCTS.map(({ img, name, price }) => (
            <div key={img}>
              <img src={`${IMG}/shop-${img}.webp`} width="720" height="900" loading="lazy" alt="" />
              <p>{name}</p>
              <p className="sv-shop-price">{price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const SCREENS = [
  { key: 'products', w: 480, h: 1077, alt: 'Sellit app: the product list with prices and stock' },
  { key: 'order', w: 480, h: 1077, alt: 'Sellit app: one order with its products, buyer, and payment status' },
  { key: 'home', w: 600, h: 1347, alt: 'Sellit app: the home screen with sales and what needs attention' },
]

export function AppScreens() {
  return (
    <>
      <div className="sv-phones">
        {SCREENS.map(({ key, w, h, alt }) => (
          <div className="sv-phone" key={key}>
            <img src={`${IMG}/app-${key}.webp`} width={w} height={h} loading="lazy" alt={alt} />
          </div>
        ))}
      </div>
      <p className="sv-note">The seller app, showing the demo shop.</p>
    </>
  )
}

export function AiChats() {
  return (
    <div className="sv-chats">
      <div
        className="sv-chat"
        role="img"
        aria-label="A buyer asks on Instagram whether a bag is in stock. The AI seller answers with the product, asks for an address, and places the order."
      >
        <div aria-hidden="true">
          <div className="sv-chat-head">
            <span className="sv-avatar">N</span>
            <span className="sv-chat-who"><b>Nino</b><small>Instagram</small></span>
            <span className="sv-tag is-ai"><IconSparkles size={12} stroke={2.2} /> AI seller</span>
          </div>
          <div className="sv-thread">
            <img className="sv-photo" src={`${IMG}/shop-bag-shot.webp`} width="720" height="900" loading="lazy" alt="" />
            <p className="sv-msg">Is this bag in stock?</p>
            <div className="sv-item is-right">
              <img src={`${IMG}/shop-bag-shot.webp`} width="720" height="900" loading="lazy" alt="" />
              <span><b>Leather bag</b><small>220.00 ₾, in stock</small></span>
            </div>
            <p className="sv-msg">I'll take it.</p>
            <p className="sv-msg is-right">What's your delivery address?</p>
            <p className="sv-msg">Tbilisi, 12 Vazha-Pshavela Ave.</p>
            <p className="sv-done"><IconCheck size={15} stroke={2.6} /> Order placed in the chat</p>
          </div>
        </div>
      </div>

      <div
        className="sv-chat"
        role="img"
        aria-label="The seller sends an AI app a photo of a cardigan and a price. The app adds it to the shop as a draft and asks before publishing."
      >
        <div aria-hidden="true">
          <div className="sv-chat-head">
            <span className="sv-avatar is-dark"><IconMessageCircle size={16} stroke={1.9} /></span>
            <span className="sv-chat-who"><b>AI app</b><small>ChatGPT, Claude</small></span>
            <span className="sv-tag is-on">Sellit connected</span>
          </div>
          <div className="sv-thread">
            <img className="sv-photo is-right" src={`${IMG}/shop-cardigan.webp`} width="720" height="900" loading="lazy" alt="" />
            <p className="sv-msg is-right">Add this cardigan to the shop for 189 ₾</p>
            <div className="sv-item">
              <img src={`${IMG}/shop-cardigan.webp`} width="720" height="900" loading="lazy" alt="" />
              <span><b>Wool cardigan</b><small>189.00 ₾</small><small>Draft, buyers do not see it yet</small></span>
            </div>
            <div className="sv-msg">
              I added it as a draft. Publish it to the shop?
              <span className="sv-actions"><span className="is-main">Publish</span><span>Not yet</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
