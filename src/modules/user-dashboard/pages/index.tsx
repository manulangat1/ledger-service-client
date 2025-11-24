import React, { useEffect, useState } from "react";
import { fetchTransactions, searchWalletTransaction } from "../_redux";
import type { AxiosError } from "axios";
import {
  Button,
  Pagination,
  Skeleton,
  Box,
  Paper,
  Typography,
  Grid,
} from "@mui/material";
import NumberOfRows from "../../../common/Select/NumberOfRows";
import WalletTransactionsTable from "./WalletTransactionsTable";
import SelectBox from "../../../common/Select/SelectBox";
import {
  operationFilterValues,
  walletTransactionSource,
  walletTransactionStatus,
} from "../../../helpers/constants";
import { useParams } from "react-router";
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

function UserDashboard() {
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

  const searchForTransactions = async (
    source: string,
    status: string,
    operation: string
  ) => {
    try {
      if (source || status || operation) {
        setLoadingData(true);
        const res = await searchWalletTransaction(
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
    } catch (error: any) {
      console.log(error);
      setLoadingData(false);
      handleAlert({
        message: error?.response?.data?.message,
        iconType: "error",
      });
    }
  };

  const getTransactions = async () => {
    try {
      setLoading(true);
      const res = await fetchTransactions(walletId);
      if (res.status === 200) {
        setTransactions(res.data.data);
        handleAlert({ message: res.data.message, iconType: "success" });
        window.scrollTo({ behavior: "smooth", top: 0 });
      }
    } catch (err: unknown) {
      const error = err as AxiosError<any>;
      setErrorMessage(
        error?.response?.data?.message || "Unable to load transactions"
      );
      handleAlert({
        message: error?.response?.data?.message,
        iconType: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTransactions();
  }, [page, limit]);

  const setValue = (val: string, type: any) => {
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
          <Skeleton
            variant="rectangular"
            width={240}
            height={118}
            sx={{ mb: 2 }}
          />
          <Skeleton variant="rectangular" width={240} height={118} />
        </Box>
      ) : (
        <Paper elevation={3} sx={{ borderRadius: "16px", p: 4 }}>
          <Box component="form" sx={{ maxWidth: "900px", mx: "auto", mb: 4 }}>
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

          <Paper sx={{ p: 2, borderRadius: "12px", overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#e0e0e0" }}>
                  {tableHeaders.map((header, i) => (
                    <th
                      key={i}
                      style={{
                        minWidth: "120px",
                        padding: "12px",
                        textAlign: "center",
                        fontWeight: 600,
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
            }}
          >
            {totalPages > 0 && (
              <Pagination
                page={page}
                count={totalPages}
                onChange={(_e, v) => setPage(v)}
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

export default UserDashboard;
