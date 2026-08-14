export const INSTAGRAM_URL = 'https://instagram.com/yourhandle'
export const ETSY_URL = 'https://etsy.com/shop/yourshop'

export const site = {
  name: '[Your Name]',
  location: '[City], [Country]',
  greeting: 'Hello there,',
  intro:
    "I'm a founder, builder, and the person behind the camera. This little corner of the internet is just getting started \u2014 here's a bit about what I'm up to while I put the rest together.",
  year: new Date().getFullYear(),
  sections: [
    {
      key: 'career',
      label: 'Career',
      body: "Over the past [X] years I've worked across [industry/roles], leading [teams or products] and shipping work I care about. A fuller story is on its way.",
    },
    {
      key: 'next',
      label: "What's next",
      body: "Right now I'm heads-down as a founder, starting something new in [space]. It's early, it's exciting, and I can't wait to share more soon.",
    },
    {
      key: 'photography',
      label: 'Behind the lens',
      body: "When I step away from the screen, I'm usually shooting [film / street / landscapes].",
      hasInstagram: true,
    },
  ],
} as const
