import { api } from "./api";

export const depositChips = async (data: {
    amount: number,
    targetUserId: string
}) => {

    // এখানে তোমার backend API বসবে

    const res = await api.post("api/admin/deposit-chips", data);

    return res.data;

};