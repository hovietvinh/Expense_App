import mongoose, { Document, Schema } from 'mongoose';
import { ExpenseStatus } from '../types';

export interface IExpenseRequestDocument extends Document {
  itemName: string;
  amount: number;
  reason: string;
  status: ExpenseStatus;
  userId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ExpenseRequestSchema = new Schema<IExpenseRequestDocument>(
  {
    itemName: {
      type: String,
      required: true,
      trim: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    reason: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(ExpenseStatus),
      default: ExpenseStatus.PENDING,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export const ExpenseRequest = mongoose.model<IExpenseRequestDocument>(
  'ExpenseRequest',
  ExpenseRequestSchema
);
