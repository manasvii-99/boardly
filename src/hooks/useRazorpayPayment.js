import { useCallback, useEffect, useState } from "react";
import { http } from "../shared/http";
import { loadRazorpayScript } from "../shared/razorpay";

/**
 * Manages subscription status fetching and Razorpay checkout/verification.
 */
export function useRazorpayPayment({ onSuccess } = {}) {
  const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY;
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const showMessage = useCallback((type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: "", text: "" }), 5000);
  }, []);

  const fetchSubscriptionStatus = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await http.get("/payment/subscription-status");
      setSubscription(data);
    } catch (error) {
      showMessage(
        "error",
        "Failed to retrieve subscription status. Please try again later."
      );
      console.error("Subscription status error:", error);
    } finally {
      setLoading(false);
    }
  }, [showMessage]);

  const handlePaymentSuccess = useCallback(
    async (response) => {
      const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
        response;

      if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature) {
        showMessage("error", "Invalid payment response. Please contact support.");
        return;
      }

      setLoading(true);
      showMessage("info", "Verifying payment, please wait...");
      try {
        await http.post("/payment/verify-payment", {
          razorpay_payment_id,
          razorpay_order_id,
          razorpay_signature,
        });

        showMessage("success", "Payment successful and subscription updated!");
        await fetchSubscriptionStatus();
        onSuccess?.();
      } catch (error) {
        showMessage("error", "Payment verification failed. Please contact support.");
        console.error("Payment verification error:", error);
      } finally {
        setLoading(false);
      }
    },
    [fetchSubscriptionStatus, onSuccess, showMessage]
  );

  const handlePayment = useCallback(
    async (planId, planPrice) => {
      setLoading(true);
      showMessage(
        "info",
        "Processing payment, please do not press back or refresh..."
      );
      try {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          throw new Error("Razorpay SDK failed to load");
        }

        const { data: orderData } = await http.post("/payment/create-order", {
          planType: planId,
        });

        const options = {
          key: razorpayKey,
          amount: planPrice * 100,
          currency: "INR",
          name: "Boardly.in",
          description: `Payment for ${planId}`,
          order_id: orderData.orderId,
          handler: async (response) => {
            await handlePaymentSuccess(response);
          },
          prefill: {
            name: orderData.customerName,
            email: orderData.customerEmail,
          },
          theme: {
            color: "#3399cc",
          },
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
      } catch (error) {
        showMessage("error", "Failed to initiate payment. Please try again later.");
        console.error("Payment initiation error:", error);
      } finally {
        setLoading(false);
      }
    },
    [handlePaymentSuccess, razorpayKey, showMessage]
  );

  useEffect(() => {
    fetchSubscriptionStatus();
    loadRazorpayScript();
  }, [fetchSubscriptionStatus]);

  return {
    subscription,
    loading,
    message,
    handlePayment,
  };
}
