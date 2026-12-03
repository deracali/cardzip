import React from 'react';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const getIconName = (category: string) => {
  switch (category) {
    case 'business_appointment':
      return 'calendar-check';
    case 'withdrawal':
      return 'bank-transfer';
    case 'bill_payment':
      return 'receipt-text-check';
    case 'virtual_number':
      return 'sim';
    case 'gift_card':
      return 'gift';
    case 'store_order':
      return 'shopping';
    default:
      return 'bell';
  }
};

interface NotificationCategoryIconProps {
  category: string;
  size: number;
  color: string;
}

export default function NotificationCategoryIcon({ category, size, color }: NotificationCategoryIconProps) {
  return <MaterialCommunityIcons name={getIconName(category)} size={size} color={color} />;
}
