export interface ServiceInfo {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  symptoms: string[];
  procedures: string[];
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  category: string;
  experience: number;
  education: string;
  skills: string[];
  avatarSeed: string;
  availableDays: string[]; // e.g. ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб"]
  availableHours: string[]; // e.g. ["09:00", "10:00", ...]
}

export interface PriceItem {
  id: string;
  category: string;
  name: string;
  price: number;
  duration?: string;
}

export interface Booking {
  id: string;
  patientName: string;
  patientPhone: string;
  doctorId: string;
  doctorName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: 'confirmed' | 'cancelled';
  createdAt: string;
}
