import images from './images';

const wines = [
  {
    title: 'Nandi Hills Chenin Blanc',
    price: '₹480',
    tags: 'KA | 150 ml',
  },
  {
    title: 'Grover Zampa La Reserve',
    price: '₹620',
    tags: 'KA | 150 ml',
  },
  {
    title: 'Kaveri Craft Lager',
    price: '₹340',
    tags: 'BLR | Pint',
  },
  {
    title: 'Cubbon Park Pale Ale',
    price: '₹360',
    tags: 'BLR | Pint',
  },
  {
    title: 'Arabica Cold Brew Stout',
    price: '₹390',
    tags: 'BLR | Pint',
  },
];

const cocktails = [
  {
    title: 'Silk Board Spritz',
    price: '₹520',
    tags: 'Aperitif | kaffir lime | sparkling water',
  },
  {
    title: 'Koramangala Highball',
    price: '₹480',
    tags: 'Dark rum | ginger beer | basil lime',
  },
  {
    title: 'Cubbon Citrus Sour',
    price: '₹450',
    tags: 'Gin | citrus | kokum | egg white',
  },
  {
    title: 'Malleswaram Old Fashioned',
    price: '₹560',
    tags: 'Bourbon | jaggery | orange bitters',
  },
  {
    title: 'Indiranagar Negroni',
    price: '₹590',
    tags: 'Gin | vermouth | Campari | orange',
  },
];

const awards = [
  {
    imgUrl: images.award02,
    title: 'Best Modern Indian 2024',
    subtitle: 'Culinary Collective India Awards.',
  },
  {
    imgUrl: images.award01,
    title: 'Bangalore Dining Pick',
    subtitle: 'Featured in Deccan Epicure.',
  },
  {
    imgUrl: images.award05,
    title: 'Sustainability Seal',
    subtitle: 'Farm-to-table sourcing recognition.',
  },
  {
    imgUrl: images.award03,
    title: 'Chef of the Year',
    subtitle: 'South India Food & Wine Guide.',
  },
];

export default { wines, cocktails, awards };
