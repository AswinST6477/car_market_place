export const DEFAULT_ADMIN_ID = 1;
export const DEFAULT_CUSTOMER_ID = 2;
export const DEFAULT_DEALER_ID = 3;

export const verificationStatuses = {
  PENDING: {
    id: 1,
    name: "pending",
    description: "Verification status is pending , if the admin not approved",
  },
  APPROVED: {
    id: 2,
    name: "approved",
    description: "When the admin approved the dealer profile",
  },
  REJECTED: {
    id: 3,
    name: "rejected",
    description: "When the admin reject the dealer profile",
  },
  IN_HOLD: {
    id: 4,
    name: "in_hold",
    description: "When the admin hold the dealer profile",
  },
};
