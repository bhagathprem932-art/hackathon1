
import { LostItem, ItemResponse, User, ItemStatus, Category } from '../types';

const ITEMS_KEY = 'campus_lost_items';
const RESPONSES_KEY = 'campus_item_responses';
const USER_KEY = 'campus_current_user';

export const mockDb = {
  // User operations
  getCurrentUser: (): User | null => {
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  },
  
  setCurrentUser: (user: User | null) => {
    if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
    else localStorage.removeItem(USER_KEY);
  },

  // Item operations
  getItems: (): LostItem[] => {
    const itemsStr = localStorage.getItem(ITEMS_KEY);
    const items: LostItem[] = itemsStr ? JSON.parse(itemsStr) : [];
    return items.sort((a, b) => b.createdAt - a.createdAt);
  },

  addItem: (item: LostItem) => {
    const items = mockDb.getItems();
    items.push(item);
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
  },

  updateItemStatus: (itemId: string, status: ItemStatus) => {
    const items = mockDb.getItems();
    const index = items.findIndex(i => i.id === itemId);
    if (index !== -1) {
      items[index].status = status;
      localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    }
  },

  deleteItem: (itemId: string) => {
    const items = mockDb.getItems();
    const filtered = items.filter(i => i.id !== itemId);
    localStorage.setItem(ITEMS_KEY, JSON.stringify(filtered));
  },

  // Response operations
  getResponses: (itemId?: string): ItemResponse[] => {
    const respStr = localStorage.getItem(RESPONSES_KEY);
    const allResponses: ItemResponse[] = respStr ? JSON.parse(respStr) : [];
    if (itemId) return allResponses.filter(r => r.itemId === itemId);
    return allResponses;
  },

  addResponse: (response: ItemResponse) => {
    const responses = mockDb.getResponses();
    responses.push(response);
    localStorage.setItem(RESPONSES_KEY, JSON.stringify(responses));
  }
};

// Initial Data Seed
if (!localStorage.getItem(ITEMS_KEY)) {
  const seedItems: LostItem[] = [
    {
      id: '1',
      userId: 'admin-1',
      userName: 'Campus Admin',
      name: 'Blue Hydro Flask',
      category: Category.OTHER,
      description: 'Found a blue hydro flask near the library entrance. It has a sticker of a mountain.',
      location: 'Main Library',
      dateLost: '2024-03-20',
      status: ItemStatus.LOST,
      contactEmail: 'admin@university.edu',
      contactPhone: '555-0199',
      createdAt: Date.now() - 1000000,
      imageUrl: 'https://picsum.photos/seed/bottle/400/300'
    },
    {
      id: '2',
      userId: 'user-2',
      userName: 'John Doe',
      name: 'MacBook Air M2',
      category: Category.ELECTRONICS,
      description: 'Left my laptop in the Student Union, Room 302. Silver color, 13-inch.',
      location: 'Student Union',
      dateLost: '2024-03-18',
      status: ItemStatus.LOST,
      contactEmail: 'jdoe@university.edu',
      contactPhone: '555-0211',
      createdAt: Date.now() - 500000,
      imageUrl: 'https://picsum.photos/seed/laptop/400/300'
    }
  ];
  localStorage.setItem(ITEMS_KEY, JSON.stringify(seedItems));
}
