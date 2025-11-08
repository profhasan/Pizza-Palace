import data from './pizza-images.json';

export type PizzaImage = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PizzaImages: PizzaImage[] = data.pizzaImages;
