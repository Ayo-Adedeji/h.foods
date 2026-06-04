import img10 from '../assets/10.jpg'
import img6 from '../assets/6.jpg'
import img4 from '../assets/4.jpg'
import img5 from '../assets/5.jpg'
import img3 from '../assets/3.jpg'
import img7 from '../assets/7.jpg'
import imgCinnamon from '../assets/IMG_3098.JPG'
import img14 from '../assets/14.JPG'

const products = [
  {
    id: 'cayenne',
    name: 'Cayenne Pepper',
    tagline: 'Bold spicy essential',
    image: img10,
    uses: ['Soups', 'Stews', 'Sauces'],
    benefit: 'Supports metabolism',
    size: '80g – 100g',
    price: '₦2,000 – ₦2,700',
    badge: 'Best Seller',
  },
  {
    id: 'suya',
    name: 'Suya Spice',
    tagline: 'Authentic Nigerian suya blend',
    image: img4,
    uses: ['Grilled Meat', 'BBQ', 'Shawarma'],
    benefit: 'Enhances aroma & flavour',
    size: '80g – 100g',
    price: '₦2,000 – ₦2,700',
    badge: 'Popular',
  },
  {
    id: 'pepper-soup',
    name: 'Pepper Soup Spice Mix',
    tagline: 'Rich authentic blend',
    image: img5,
    uses: ['Pepper Soup', 'Stews', 'Broths'],
    benefit: 'Deep aroma & warmth',
    size: '80g – 100g',
    price: '₦2,000 – ₦2,700',
    badge: null,
  },
  {
    id: 'turmeric',
    name: 'Turmeric Powder',
    tagline: 'Golden spice of wellness',
    image: img6,
    uses: ['Soups', 'Teas', 'Smoothies'],
    benefit: 'Anti-inflammatory properties',
    size: '80g – 100g',
    price: '₦2,000',
    badge: null,
  },
  {
    id: 'garlic',
    name: 'Garlic Powder',
    tagline: 'Bold savoury flavour',
    image: img3,
    uses: ['Soups', 'Stews', 'Marinades'],
    benefit: 'Natural flavour boost',
    size: '80g – 100g',
    price: '₦2,000',
    badge: null,
  },
  {
    id: 'ginger',
    name: 'Ginger Powder',
    tagline: 'Warm aromatic spice',
    image: img7,
    uses: ['Teas', 'Soups', 'Baking'],
    benefit: 'Supports digestion',
    size: '80g – 100g',
    price: '₦2,000',
    badge: null,
  },
  {
    id: 'cinnamon',
    name: 'Cinnamon Powder',
    tagline: 'Warm spice for sweet & savoury',
    image: imgCinnamon,
    uses: ['Tea', 'Baking', 'Smoothies'],
    benefit: 'Blood sugar balance',
    size: '80g – 100g',
    price: '₦2,000',
    badge: null,
  },
  {
    id: 'tapioca',
    name: 'Tapioca',
    tagline: 'Versatile traditional staple',
    image: img14,
    uses: ['Snacks', 'Drinks', 'Desserts'],
    benefit: 'Energy-rich & gluten-free',
    size: 'Various',
    price: 'Contact for pricing',
    badge: 'Special',
  },
]

export default products
