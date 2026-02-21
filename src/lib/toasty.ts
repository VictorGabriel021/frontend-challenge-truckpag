import Toast from "typescript-toastify";

export const showToast = (
  msg: string,
  type: "success" | "error" | "info" | "default" = "default",
) =>
  new Toast({
    position: "bottom-right",
    toastMsg: msg,
    autoCloseTime: 3000,
    canClose: true,
    showProgress: true,
    pauseOnHover: true,
    pauseOnFocusLoss: true,
    type,
    theme: "light",
  });
