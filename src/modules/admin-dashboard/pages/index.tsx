import React, { useEffect, useState } from "react";
import SelectBox from "../../../common/Select/SelectBox";
import {
  operationFilterValues,
  walletTransactionSource,
  walletTransactionStatus,
} from "../../../helpers/constants";

import {
  Box,
  Button,
  Pagination,
  Paper,
  Skeleton,
  Typography,
  Grid,
} from "@mui/material";

import WalletTransactionsTable from "../../user-dashboard/pages/WalletTransactionsTable";
import NumberOfRows from "../../../common/Select/NumberOfRows";
import { useParams } from "react-router";
import {
  fetchAdminTransactions,
  searchAdminWalletTransaction,
} from "../_redux";
import handleAlert from "../../../common/Alerts/handleAlert";

const tableHeaders = [
  "Transaction ID",
  "Date Executed",
  "Operation Type",
  "Action Type",
  "Currency",
  "Original Amount",
  "Transaction Fees",
  "Transaction Status",
];

function AdminDashboard() {
  const { id } = useParams();
  const walletId = Number(id);

  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  const [operation, setOperation] = useState("");
  const [source, setAction] = useState("");
  const [status, setStatus] = useState("");

  const [transactions, setTransactions] = useState([]);
  const [errorMessage, setErrorMessage] = useState(null);

  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalRecord, setTotalRecord] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const searchForTransactions = async (source, status, operation) => {
    try {
      if (source || status || operation) {
        setLoadingData(true);

        const res = await searchAdminWalletTransaction(
          walletId,
          source,
          status,
          operation,
          page,
          limit
        );

        if (res.status === 200) {
          setTransactions(res.data.data);
          setLoadingData(false);
          handleAlert({ message: res.data.message, iconType: "success" });
        }
      }
    } catch (error) {
      console.log(error);
      setLoadingData(false);
    }
  };

  const getTransactions = async () => {
    try {
      setLoading(true);
      const res = await fetchAdminTransactions(walletId);

      if (res.status === 200) {
        setTransactions(res.data.data);
        window.scrollTo({ behavior: "smooth", top: 0 });
        handleAlert({ message: res.data.message, iconType: "success" });
      }
    } catch (err) {
      setErrorMessage(
        err?.response?.data?.message || "Unable to load transactions"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTransactions();
  }, [page, limit]);

  const setValue = (val, type) => {
    if (type === "operation") setOperation(val);
    else if (type === "action") setAction(val);
    else if (type === "status") setStatus(val);
  };

  return (
    <Box sx={{ p: 4, backgroundColor: "#f5f6fa", minHeight: "100vh" }}>
      {errorMessage && (
        <Typography color="error" fontSize="20px" fontWeight={600}>
          {errorMessage}
        </Typography>
      )}

      {loading ? (
        <Box sx={{ textAlign: "center", mt: 15 }}>
          <Typography variant="h5" sx={{ mb: 3 }}>
            Loading...
          </Typography>
          <Skeleton variant="rectangular" width={240} height={118} />
          <Skeleton
            variant="rectangular"
            width={240}
            height={118}
            sx={{ mt: 2 }}
          />
        </Box>
      ) : (
        <Paper
          elevation={3}
          sx={{
            borderRadius: "16px",
            p: 4,
            background: "#ffffff",
          }}
        >
          <Box
            component="form"
            sx={{
              maxWidth: "800px",
              mx: "auto",
              mb: 4,
              p: 3,
              backgroundColor: "#f9f9f9",
              borderRadius: "12px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.08)",
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <SelectBox
                  name="Operation Filters"
                  options={operationFilterValues}
                  width="100%"
                  setValue={setValue}
                  type="operation"
                  originalFormat={true}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <SelectBox
                  name="Status Filters"
                  options={walletTransactionStatus}
                  width="100%"
                  setValue={setValue}
                  type="status"
                  originalFormat={true}
                />
              </Grid>

              <Grid item xs={12} md={4}>
                <SelectBox
                  name="Action Filters"
                  options={walletTransactionSource}
                  width="100%"
                  setValue={setValue}
                  type="action"
                  originalFormat={true}
                />
              </Grid>

              <Grid item xs={12}>
                <Button
                  variant="contained"
                  fullWidth
                  sx={{ py: 1.5, fontWeight: 600 }}
                  onClick={(e) => {
                    e.preventDefault();
                    searchForTransactions(source, status, operation);
                  }}
                >
                  Search
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Table */}
          <Paper
            sx={{
              p: 2,
              borderRadius: "12px",
              overflowX: "auto",
              mb: 3,
            }}
            elevation={1}
          >
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  {tableHeaders.map((header, i) => (
                    <th
                      key={i}
                      style={{
                        minWidth: "120px",
                        padding: "12px",
                        textAlign: "center",
                        color: "#1976d2",
                        fontWeight: 600,
                        borderBottom: "2px solid #e0e0e0",
                      }}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {transactions.map((transaction, idx) => (
                  <WalletTransactionsTable
                    key={transaction.id}
                    transaction={transaction}
                    rowIndex={idx}
                  />
                ))}
              </tbody>
            </table>

            {loadingData && (
              <Typography textAlign="center" mt={2}>
                Loading filtered results...
              </Typography>
            )}
          </Paper>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              mt: 3,
              alignItems: "center",
              px: 2,
            }}
          >
            {totalPages > 0 && (
              <Pagination
                page={page}
                count={totalPages}
                onChange={(e, v) => setPage(v)}
              />
            )}

            {totalRecord > 10 && (
              <NumberOfRows
                handleChangeLimit={(e) => {
                  setPage(1);
                  setLimit(e.target.value);
                }}
                totalRecord={totalRecord}
              />
            )}
          </Box>
        </Paper>
      )}
    </Box>
  );
}

export default AdminDashboard;
