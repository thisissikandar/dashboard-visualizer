import { ApiResponse, FilterParams } from "@/types";

const API_URL = "https://backend-interview-i07d.onrender.com/api/v1/dashboard"; 

export const fetchDashboardData = async (filterParams: FilterParams): Promise<ApiResponse> => {
  const queryParams = new URLSearchParams();
  Object.entries(filterParams).forEach(([key, value]) => {
    if (value) queryParams.append(key, value);
  });

  const response = await fetch(`${API_URL}?${queryParams}`);
  
  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  const data: ApiResponse = await response.json();
  return data;
};