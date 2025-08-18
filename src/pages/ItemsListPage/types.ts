interface IItem {
  id: number;
  title: string;
  price: number;
  imageUrl: string;
  isLiked: boolean;
  isInCart: boolean;
}

export type { IItem };