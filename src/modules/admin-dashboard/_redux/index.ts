import axios from "axios";
import api from "../../../helpers/api";

const VITE_APP_BASE_URL = import.meta.env.VITE_APP_BASE_URL;

const FETCH_ALL_ADMIN_TRANSACTIONS_URL = `${VITE_APP_BASE_URL}/admin/transactions`;
const FETCH_ANALYTICS = `${VITE_APP_BASE_URL}/admin/analytics`;
const ADMIN_ADD_USER_URL = `${VITE_APP_BASE_URL}/admin/user`;
const fetchAdminTransactions = async (id: number) => {
  const res = api.get(`${FETCH_ALL_ADMIN_TRANSACTIONS_URL}`);
  return res;
};

const searchAdminWalletTransaction = async (
  id: number,
  source: string,
  status: string,
  operation: string,
  page: number,
  limit: number
) => {
  let URL = `${FETCH_ALL_ADMIN_TRANSACTIONS_URL}?`;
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

const fetchAnalytics = async () => {
  const res = api.get(`${FETCH_ANALYTICS}`);
  return res;
};

const addUser = async ({ email, firstName, lastName, username }: any) => {
  const res = api.post(ADMIN_ADD_USER_URL, {
    email,
    firstName,
    lastName,
    username,
  });
  return res;
};

export {
  fetchAdminTransactions,
  searchAdminWalletTransaction,
  fetchAnalytics,
  addUser,
};
