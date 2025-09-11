export interface BookingResponse {
  success: boolean;
  booking?: {
    id: string;
    name: string;
    email: string;
    date: Date;
    time: string;
    message?: string;
    createdAt: Date;
    updatedAt: Date;
  };
  error?: string;
}

export interface BookingData {
  name: string;
  email: string;
  date: string;
  time: string;
  message?: string;
}