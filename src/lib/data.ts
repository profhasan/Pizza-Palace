import type { Pizza, Topping } from './types';

export const toppings: Topping[] = [
  { id: 't1', name: 'Extra Cheese', price: 150 },
  { id: 't2', name: 'Pepperoni', price: 200 },
  { id: 't3', name: 'Mushrooms', price: 100 },
  { id: 't4', name: 'Onions', price: 75 },
  { id: 't5', name: 'Bacon', price: 250 },
  { id: 't6', name: 'Olives', price: 100 },
  { id: 't7', name: 'Jalapeños', price: 120 },
  { id: 't8', name: 'Grilled Chicken', price: 220 },
];

export const pizzas: Pizza[] = [
  {
    id: 'p1',
    name: 'Classic Margherita',
    description: 'A timeless classic with fresh mozzarella, San Marzano tomatoes, and basil.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-margherita',
  },
  {
    id: 'p2',
    name: 'Pepperoni Feast',
    description: 'Loaded with premium pepperoni and a blend of Italian cheeses.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-pepperoni',
  },
  {
    id: 'p3',
    name: 'Garden Veggie',
    description: 'A delightful mix of bell peppers, onions, olives, and mushrooms.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-veggie',
  },
  {
    id: 'p4',
    name: 'BBQ Chicken Supreme',
    description: 'Tangy BBQ sauce, grilled chicken, red onions, and cilantro.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-bbq',
  },
  {
    id: 'p5',
    name: 'Hawaiian Paradise',
    description: 'A sweet and savory combination of juicy pineapple and savory ham.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-hawaiian',
  },
  {
    id: 'p6',
    name: 'Spicy Peri Peri',
    description: 'Hot peri-peri sauce, chicken, and jalapeños for spice lovers.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-periperi',
  },
  {
    id: 'p7',
    name: 'Cheesy Overload',
    description: 'Layered with mozzarella, cheddar, and parmesan — pure cheese heaven.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-cheese',
  },
  {
    id: 'p8',
    name: 'Meat Lovers',
    description: 'Packed with pepperoni, sausage, beef, and bacon for carnivores.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-meat',
  },
  {
    id: 'p9',
    name: 'Tandoori Delight',
    description: 'Fusion of traditional tandoori chicken and creamy sauce.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-tandoori',
  },
  {
    id: 'p10',
    name: 'Mexican Hot',
    description: 'Zesty Mexican sauce, sweet corn, jalapeños, and red peppers.',
    prices: { S: 399, M: 699, L: 999 },
    imageId: 'pizza-mexican',
  },
];
