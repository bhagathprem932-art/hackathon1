
import React from 'react';
import { 
  CreditCard, 
  Smartphone, 
  ShoppingBag, 
  Book, 
  Laptop, 
  HelpCircle,
  LucideIcon 
} from 'lucide-react';
import { Category } from './types';

export const CATEGORY_ICONS: Record<Category, LucideIcon> = {
  [Category.ID_CARD]: CreditCard,
  [Category.PHONE]: Smartphone,
  [Category.BAG]: ShoppingBag,
  [Category.BOOK]: Book,
  [Category.ELECTRONICS]: Laptop,
  [Category.OTHER]: HelpCircle,
};

export const UNIVERSITY_NAME = "State Global University";
export const CAMPUS_DOMAIN = "university.edu";
