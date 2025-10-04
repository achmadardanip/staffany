export const getErrorMessage = (error: any): string => {
  if (error.response) {
    return error.response.data?.message || error.response.statusText || "An error occurred";
  }
  if (error.request) {
    return "No response from server";
  }
  return error.message || "An error occurred";
};
