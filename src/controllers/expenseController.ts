import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { ExpenseRequest } from '../models/ExpenseRequest';
import { ExpenseStatus, UserRole } from '../types';
import mongoose from 'mongoose';

export async function createExpense(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ errors: errors.array() });
    return;
  }

  const { itemName, amount, reason } = req.body;
  const userId = req.user!.userId;

  const expense = await ExpenseRequest.create({
    itemName,
    amount,
    reason,
    userId: new mongoose.Types.ObjectId(userId),
  });

  res.status(201).json({
    id: expense._id,
    itemName: expense.itemName,
    amount: expense.amount,
    reason: expense.reason,
    status: expense.status,
    createdAt: expense.createdAt,
  });
}

export async function getMyExpenses(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;

  const expenses = await ExpenseRequest.find({ userId }).sort({
    createdAt: -1,
  });

  res.json(
    expenses.map((e) => ({
      id: e._id,
      itemName: e.itemName,
      amount: e.amount,
      reason: e.reason,
      status: e.status,
      createdAt: e.createdAt,
      updatedAt: e.updatedAt,
    }))
  );
}

export async function getAllExpenses(req: Request, res: Response): Promise<void> {
  const expenses = await ExpenseRequest.find()
    .populate('userId', 'username')
    .sort({ createdAt: -1 });

  res.json(
    expenses.map((e) => ({
      id: e._id,
      itemName: e.itemName,
      amount: e.amount,
      reason: e.reason,
      status: e.status,
      user: e.userId,
      createdAt: e.createdAt,
      updatedAt: e.updatedAt,
    }))
  );
}

export async function deleteExpense(req: Request, res: Response): Promise<void> {
  const { id } = req.params;
  const userId = req.user!.userId;
  const role = req.user!.role;

  const expense = await ExpenseRequest.findById(id);
  if (!expense) {
    res.status(404).json({ error: 'Expense request not found' });
    return;
  }

  if (role === UserRole.USER) {
    if (expense.userId.toString() !== userId) {
      res.status(403).json({ error: 'You can only delete your own requests' });
      return;
    }
    if (expense.status !== ExpenseStatus.PENDING) {
      res.status(400).json({
        error: 'Can only delete requests with Pending status',
      });
      return;
    }
  }

  await ExpenseRequest.findByIdAndDelete(id);
  res.status(204).send();
}

export async function approveExpense(req: Request, res: Response): Promise<void> {
  const { id } = req.params;

  const expense = await ExpenseRequest.findById(id);
  if (!expense) {
    res.status(404).json({ error: 'Expense request not found' });
    return;
  }

  if (expense.status !== ExpenseStatus.PENDING) {
    res.status(400).json({
      error: 'Can only approve requests with Pending status',
    });
    return;
  }

  expense.status = ExpenseStatus.APPROVED;
  await expense.save();

  res.json({
    id: expense._id,
    itemName: expense.itemName,
    amount: expense.amount,
    reason: expense.reason,
    status: expense.status,
    updatedAt: expense.updatedAt,
  });
}

export async function rejectExpense(req: Request, res: Response): Promise<void> {
  const { id } = req.params;

  const expense = await ExpenseRequest.findById(id);
  if (!expense) {
    res.status(404).json({ error: 'Expense request not found' });
    return;
  }

  if (expense.status !== ExpenseStatus.PENDING) {
    res.status(400).json({
      error: 'Can only reject requests with Pending status',
    });
    return;
  }

  expense.status = ExpenseStatus.REJECTED;
  await expense.save();

  res.json({
    id: expense._id,
    itemName: expense.itemName,
    amount: expense.amount,
    reason: expense.reason,
    status: expense.status,
    updatedAt: expense.updatedAt,
  });
}
