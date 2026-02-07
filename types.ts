
export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  category: string;
  connectivity: 'WiFi' | 'Zigbee' | 'Bluetooth';
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Step {
  number: number;
  title: string;
  description: string;
}

export type PageType = 'home' | 'products' | 'about' | 'solutions' | 'contact';
