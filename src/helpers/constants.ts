export const operationFilterValues = [
  { id: 1, value: "DEBIT" },
  { id: 2, value: "CREDIT" },
];

export const walletTransactionStatus = [
  { id: 1, value: "PENDING" },
  { id: 2, value: "COMPLETED" },
  { id: 3, value: "REVERSED" },
  { id: 4, value: "TRANSFER_INCOMPLETE" },
  { id: 5, value: "ARCHIVED" },
];

export const walletTransactionSource = [
  { id: 1, value: "TOP_UP" },
  { id: 2, value: "REFUND" },
  { id: 3, value: "WITHDRAW" },
  { id: 4, value: "TRANSFER" },
];

export const Role = {
  ADMIN: "ADMIN",
  USER: "USER",
} as const;
