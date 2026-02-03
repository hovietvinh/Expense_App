export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

export enum ExpenseStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
}

export interface IUser {
  _id: string;
  username: string;
  password: string;
  role: UserRole;
  createdAt: Date;
}

export interface IExpenseRequest {
  _id: string;
  itemName: string;
  amount: number;
  reason: string;
  status: ExpenseStatus;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface JwtPayload {
  userId: string;
  username: string;
  role: UserRole;
}
