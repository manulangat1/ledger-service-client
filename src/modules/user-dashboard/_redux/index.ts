import api from "../../../helpers/api";

const VITE_APP_BASE_URL = import.meta.env.VITE_APP_BASE_URL;

const FETCH_ALL_TRANSACTIONS_URL = `${VITE_APP_BASE_URL}/user/wallets`;
const FETCH_WALLET_URL = `${VITE_APP_BASE_URL}/wallets`;
const TOP_UP_WALLET_URL = `${VITE_APP_BASE_URL}/user/wallets`;
const fetchTransactions = async (id: number) => {
  const res = api.get(`${FETCH_ALL_TRANSACTIONS_URL}/${id}/transactions`);
  return res;
};

const searchWalletTransaction = async (
  id: number,
  source: string,
  status: string,
  operation: string,
  page: number,
  limit: number
) => {
  let URL = `${FETCH_ALL_TRANSACTIONS_URL}/${id}/transactions?`;
  const queryParams = ["source", "status", "operation", "page", "limit"];
  const functionParams = [source, status, operation, page, limit];

  for (let i = 0; i < functionParams.length; i++) {
    if (functionParams[i]) {
      URL = URL + "&" + queryParams[i] + "=" + functionParams[i];
    }
  }
  const res = api.get(URL);
  return res;
};
const fetchWallet = async () => {
  const res = await api.get(FETCH_WALLET_URL);
  return res;
};
const topupWallet = async (
  id: number,
  amount: number,
  idempotencyKey: string
) => {
  const res = await api.post(`${TOP_UP_WALLET_URL}/${id}/deposit`, {
    amount,
    idempotencyKey,
  });
  return res;
};

const withdraw = async (id: number, amount: number, idempotencyKey: string) => {
  const res = await api.post(`${TOP_UP_WALLET_URL}/${id}/withdraw`, {
    amount,
    idempotencyKey,
  });
  return res;
};

const transfer = async (
  id: number,
  amount: number,
  idempotencyKey: string,
  currency: string,
  username: string
) => {
  const res = await api.post(`${TOP_UP_WALLET_URL}/${id}/transfer`, {
    amount,
    idempotencyKey,
    currency,
    username,
  });
  return res;
};
export {
  fetchTransactions,
  searchWalletTransaction,
  fetchWallet,
  topupWallet,
  withdraw,
  transfer,
};
