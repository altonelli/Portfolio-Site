export const INSTAGRAM_URL = 'https://www.instagram.com/arthurtonelliphotography'
export const ETSY_URL = 'https://www.etsy.com/shop/ArthurTonelliPhoto'

export const site = {
  name: 'Arthur Luna Tonelli',
  location: 'San Francisco Bay Area',
  greeting: "Hello there, I\'m",
  intro:
    "I'm a founder, builder, and occasional photographer. My site is getting a little refresh and there will be more to come soon. \u2014 here's a bit about what I'm up to while I put the rest together.",
  year: new Date().getFullYear(),
  sections: [
    {
      key: 'career',
      label: 'Career',
      body: "I've spent over a decade working at some of the Bay Area's top fintech companies. My early career was at small start up 'ZenPayroll' that became Gusto. Later I built recommendations software at Credit Karma and was part of their acquisition to Intuit. Most recently I built novel lending products from 0-1 that changed the industry and helped Chime to IPO.",
    },
    {
      key: 'next',
      label: "What's next",
      body: "Right now I'm heads-down as a founder, starting something new in the fintech space. It's early, it's exciting, and I can't wait to share more soon.",
    },
    {
      key: 'photography',
      label: 'Behind the lens',
      body: "When I step away from the screen, I'm usually shooting landscape photography.",
      hasInstagram: true,
    },
  ],
} as const
