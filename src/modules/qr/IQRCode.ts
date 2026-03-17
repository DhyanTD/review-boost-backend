export interface IQRCode {
  id: string;
  businessId: string;
  name: string;
  description: string;
  slug: string;
  createdAt: Date;
}

export interface IQRScan {
  id: number;
  qrId: string;
  rating: number;
  reviewGenerated: boolean;
  ipAddress: string;
  createdAt: Date;
}
