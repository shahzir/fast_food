
export interface MenuItem {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface OrderDetails {
  customerName: string;
  address: string;
}
