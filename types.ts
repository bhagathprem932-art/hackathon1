
export enum Category {
  ID_CARD = 'ID Card',
  PHONE = 'Phone',
  BAG = 'Bag',
  BOOK = 'Book',
  ELECTRONICS = 'Electronics',
  OTHER = 'Other'
}

export enum ItemStatus {
  LOST = 'Lost',
  FOUND = 'Found',
  RETURNED = 'Returned'
}

export interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

export interface LostItem {
  id: string;
  userId: string;
  userName: string;
  name: string;
  category: Category;
  description: string;
  location: string;
  dateLost: string;
  imageUrl?: string;
  contactEmail: string;
  contactPhone: string;
  status: ItemStatus;
  createdAt: number;
}

export interface ItemResponse {
  id: string;
  itemId: string;
  responderId: string;
  responderName: string;
  message: string;
  proofImageUrl?: string;
  timestamp: number;
}
