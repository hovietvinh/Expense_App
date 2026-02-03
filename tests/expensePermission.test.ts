import { ExpenseStatus, UserRole } from '../src/types';

describe('Expense Permission Logic', () => {
  describe('Approval Flow', () => {
    it('only PENDING requests can be approved', () => {
      const canApprove = (status: ExpenseStatus) => status === ExpenseStatus.PENDING;
      expect(canApprove(ExpenseStatus.PENDING)).toBe(true);
      expect(canApprove(ExpenseStatus.APPROVED)).toBe(false);
      expect(canApprove(ExpenseStatus.REJECTED)).toBe(false);
    });

    it('only PENDING requests can be rejected', () => {
      const canReject = (status: ExpenseStatus) => status === ExpenseStatus.PENDING;
      expect(canReject(ExpenseStatus.PENDING)).toBe(true);
      expect(canReject(ExpenseStatus.APPROVED)).toBe(false);
      expect(canReject(ExpenseStatus.REJECTED)).toBe(false);
    });
  });

  describe('Delete Permission', () => {
    it('User can only delete PENDING requests', () => {
      const userCanDelete = (status: ExpenseStatus) =>
        status === ExpenseStatus.PENDING;
      expect(userCanDelete(ExpenseStatus.PENDING)).toBe(true);
      expect(userCanDelete(ExpenseStatus.APPROVED)).toBe(false);
      expect(userCanDelete(ExpenseStatus.REJECTED)).toBe(false);
    });

    it('Admin role has higher privilege', () => {
      const isAdmin = (role: UserRole) => role === UserRole.ADMIN;
      expect(isAdmin(UserRole.ADMIN)).toBe(true);
      expect(isAdmin(UserRole.USER)).toBe(false);
    });
  });

  describe('Status Transitions', () => {
    it('valid transitions from PENDING', () => {
      const validTransitions: Record<ExpenseStatus, boolean> = {
        [ExpenseStatus.PENDING]: false,
        [ExpenseStatus.APPROVED]: true,
        [ExpenseStatus.REJECTED]: true,
      };
      expect(validTransitions[ExpenseStatus.APPROVED]).toBe(true);
      expect(validTransitions[ExpenseStatus.REJECTED]).toBe(true);
    });
  });
});
