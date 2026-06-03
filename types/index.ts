export interface Package {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  features?: string[];
  duration?: string;
}

export interface Destination {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  travelDate: string;
  guests: number;
  packageSelected: string;
  specialRequirements: string;
}

export interface NavItem {
  label: string;
  href: string;
  id: string;
}
