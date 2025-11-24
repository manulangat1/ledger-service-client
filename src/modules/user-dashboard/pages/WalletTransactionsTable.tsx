import React from "react";
import moment from "moment";

export interface Transaction {
  id: number | string;
  status: string;
  operation: string;
  source: string;
  fee: number;
  currency: string;
  createdAt: string;
  originalAmount: number;
}

interface WalletTransactionsTableProps {
  transaction: Transaction;
  rowIndex: number;
}

function WalletTransactionsTable({
  transaction,
  rowIndex,
}: WalletTransactionsTableProps) {
  const rowBackground = rowIndex % 2 === 0 ? "#ffffff" : "#f9f9f9";

  return (
    <tr
      style={{
        backgroundColor: rowBackground,
        transition: "background-color 0.3s",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
          "#e6f0ff";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLTableRowElement).style.backgroundColor =
          rowBackground;
      }}
    >
      <td style={{ padding: "12px", textAlign: "center" }}>{transaction.id}</td>
      <td style={{ padding: "12px", textAlign: "center" }}>
        {moment(transaction.createdAt).format("YYYY-MM-DD")}
      </td>
      <td style={{ padding: "12px", textAlign: "center" }}>
        {transaction.operation}
      </td>
      <td style={{ padding: "12px", textAlign: "center" }}>
        {transaction.source}
      </td>
      <td style={{ padding: "12px", textAlign: "center" }}>
        {transaction.currency}
      </td>
      <td style={{ padding: "12px", textAlign: "center" }}>
        {transaction.originalAmount}
      </td>
      <td style={{ padding: "12px", textAlign: "center" }}>
        {transaction.fee}
      </td>
      <td style={{ padding: "12px", textAlign: "center" }}>
        {transaction.status}
      </td>
    </tr>
  );
}

export default WalletTransactionsTable;
