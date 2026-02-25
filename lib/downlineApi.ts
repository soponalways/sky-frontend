import { api } from "./api";

export const getDownlineList = async (search: string, status: string) => {

    // 🔥 এখানে তোমার backend API বসবে

    const res = await api.get("api/admin/downline-list", {

        params: {
            search,
            status
        }

    });

    return res.data;

};