export interface EnquirySubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName: string;
  domain: string;
  candidates: number;
  deliveryMode: 'Online' | 'Offline';
  location: string;
  createdAt: string;
}

export interface EnquiryFormInput {
  name: string;
  email: string;
  phone: string;
  companyName: string;
  domain: string;
  candidates: string; // Keep as string for form control, parsed to number on submit
  deliveryMode: string;
  location: string;
}
