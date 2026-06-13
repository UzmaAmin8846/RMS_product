import mongoose, { Document, Model, Schema } from 'mongoose';

export type ContactStatus = 'new' | 'read' | 'archived';
export type ContactType = 'general' | 'demo' | 'sales' | 'support';

export interface IContact extends Document {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  type: ContactType;
  status: ContactStatus;
  ipAddress?: string;
  createdAt: Date;
  updatedAt: Date;
}

const contactSchema = new Schema<IContact>(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, required: true, lowercase: true, trim: true, index: true },
    phone: { type: String, trim: true, maxlength: 40 },
    company: { type: String, trim: true, maxlength: 160 },
    subject: { type: String, required: true, trim: true, maxlength: 200 },
    message: { type: String, required: true, maxlength: 5000 },
    type: {
      type: String,
      enum: ['general', 'demo', 'sales', 'support'],
      default: 'general',
      index: true,
    },
    status: { type: String, enum: ['new', 'read', 'archived'], default: 'new', index: true },
    ipAddress: { type: String },
  },
  { timestamps: true },
);

export const Contact: Model<IContact> =
  mongoose.models.Contact || mongoose.model<IContact>('Contact', contactSchema);
