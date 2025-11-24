import React, { useEffect, useState } from "react";
import { fetchWallet, topupWallet, transfer, withdraw } from "../_redux";
import {
  Box,
  Button,
  Card,
  CardActions,
  Typography,
  CircularProgress,
} from "@mui/material";
import WalletIcon from "@mui/icons-material/Wallet";
import TopUp from "../modals/TopUp";
import WithdrawModal from "../modals/WithdrawModal";
import TransferModal from "../modals/TransferModal";
import { useNavigate } from "react-router";
import handleAlert from "../../../common/Alerts/handleAlert";

interface WalletI {
  id: number | null;
  balance: number | null;
  createdAt: string | null;
  updatedAt: string | null;
  status: string | null;
}

function Wallet() {
  const [loading, setLoading] = useState(false);
  const [wallet, setWallet] = useState<WalletI | null>(null);
  const [selectedWallet, setSelectedWallet] = useState<number | null>(null);
  const [selectedCurrency, setSelectedCurrency] = useState<string | null>(null);

  const [openTopUpModal, setOpenTopUpModal] = useState(false);
  const [openWithdrawModal, setOpenWithdrawModal] = useState(false);
  const [openTransferModal, setOpenTransferModal] = useState(false);

  const navigate = useNavigate();

  const getWallet = async () => {
    try {
      setLoading(true);
      const res = await fetchWallet();
      if (res.status === 200) {
        setWallet(res.data[0]);
        setOpenTopUpModal(false);
        setOpenWithdrawModal(false);
        setOpenTransferModal(false);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTopUp = async (id: number, amount: number, e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await topupWallet(
        selectedWallet,
        amount,
        crypto.randomUUID()
      );
      if (res.status === 201) {
        getWallet();
        handleAlert({ message: res.data.message, iconType: "success" });
      }
    } catch (err) {
      console.log(err);
      handleAlert({
        message: err?.response?.data?.message,
        iconType: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (id: number, amount: number, e: any) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (selectedWallet && amount) {
        const res = await withdraw(selectedWallet, amount, crypto.randomUUID());
        if (res.status === 201) {
          getWallet();
          handleAlert({ message: res.data.message, iconType: "success" });
        }
      }
    } catch (err) {
      console.log(err);
      handleAlert({
        message: err?.response?.data?.message,
        iconType: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTransfer = async (
    id: number,
    amount: number,
    username: string,
    e: any
  ) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log({
        selectedWallet,
        amount,

        selectedCurrency,
        username,
      });
      const res = await transfer(
        selectedWallet,
        amount,
        crypto.randomUUID(),
        selectedCurrency,
        username
      );
      if (res.status === 201) {
        getWallet();
        handleAlert({ message: res.data.message, iconType: "success" });
      }
    } catch (err) {
      console.log(err);
      handleAlert({
        message: error?.response?.data?.message,
        iconType: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const onViewTransactions = (id: number) => navigate(`transactions/${id}`);

  useEffect(() => {
    getWallet();
  }, []);

  return (
    <Box
      sx={{
        p: 4,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
      }}
    >
      {loading && <CircularProgress size={60} />}

      {!loading && wallet && (
        <Card
          sx={{
            width: "90%",
            maxWidth: 600,
            p: 5,
            borderRadius: 4,
            boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            backgroundColor: "#ffffff",
          }}
        >
          <WalletIcon sx={{ fontSize: 60, color: "#1976d2", mb: 2 }} />
          <Typography variant="h5" fontWeight={600} mb={1}>
            Wallet Balance
          </Typography>
          <Typography variant="h3" fontWeight={700} mb={3} color="#1976d2">
            {wallet.balance?.toLocaleString("en-US", {
              style: "currency",
              currency: wallet.status === "KES" ? "KES" : "USD",
            })}
          </Typography>

          <Typography variant="body2" color="text.secondary" mb={4}>
            Wallet ID: {wallet.id} <br />
            Status: {wallet.status}
          </Typography>

          <CardActions sx={{ width: "100%", justifyContent: "space-between" }}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                setSelectedWallet(wallet.id);
                setOpenTopUpModal(true);
              }}
            >
              Top Up
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => {
                setSelectedWallet(wallet.id);
                setOpenWithdrawModal(true);
              }}
            >
              Withdraw
            </Button>
            <Button
              variant="outlined"
              color="info"
              onClick={() => {
                setSelectedWallet(wallet.id);
                setSelectedCurrency(wallet.status || "KES");
                setOpenTransferModal(true);
              }}
            >
              Transfer
            </Button>
          </CardActions>

          <Button
            sx={{ mt: 3 }}
            variant="text"
            onClick={() => onViewTransactions(wallet.id!)}
          >
            View Transactions
          </Button>

          {/* Modals */}
          <TopUp
            open={openTopUpModal}
            handleClick={handleTopUp}
            onClose={() => setOpenTopUpModal(false)}
          />
          <WithdrawModal
            open={openWithdrawModal}
            handleClick={handleWithdraw}
            onClose={() => setOpenWithdrawModal(false)}
          />
          <TransferModal
            open={openTransferModal}
            handleClick={handleTransfer}
            onClose={() => setOpenTransferModal(false)}
          />
        </Card>
      )}
    </Box>
  );
}

export default Wallet;
