/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function OrderModal({ isOpen, onClose, product }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [submitted, setSubmitted] = useState(false);

  if (!product) return null;

  const WHATSAPP_NUMBER = "918278669156";

  const onSubmit = (data) => {
    const message = `
        *New Pongal Order Request ✔*

        Product: ${product.name}
        Price: ${product.price}
        Delivery Date: ${data.deliveryDate}

        Customer Name: ${data.name}
        Phone: ${data.phone}
        Address: ${data.address}

        Message:
        ${data.message || "No additional message"}
        `;

    const encodedMessage = encodeURIComponent(message.trim());

    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

    setSubmitted(true);
    reset();
  };

  const closeModal = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <div
              className="bg-white w-full max-w-lg rounded-xl shadow-lg 
max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="p-4 border-b flex justify-between items-center">
                <h3 className="text-lg font-semibold">
                  {submitted ? "Order Received" : `Order: ${product.name}`}
                </h3>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-black"
                >
                  ✕
                </button>
              </div>

              {/* Body */}
              <div className="p-5">
                {!submitted ? (
                  <div className="grid md:grid-cols-2 gap-5">
                    {/* Product Info */}
                    <div>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="rounded-md mb-3"
                      />
                      <p className="text-sm text-gray-600">
                        {product.description}
                      </p>
                      <p className="mt-2 font-medium text-jaggery">
                        {product.price}
                      </p>
                    </div>

                    {/* Form */}
                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      className="space-y-3"
                    >
                      <div>
                        <input
                          {...register("name", { required: true })}
                          placeholder="Your Name"
                          className="w-full border rounded-md px-3 py-3 text-sm"
                        />
                        {errors.name && (
                          <p className="text-xs text-red-500 mt-1">
                            Name is required
                          </p>
                        )}
                      </div>

                      <div>
                        <input
                          {...register("phone", {
                            required: true,
                            pattern: /^[0-9]{10}$/,
                          })}
                          placeholder="Phone Number"
                          className="w-full border rounded-md px-3 py-3 text-sm"
                        />
                        {errors.phone && (
                          <p className="text-xs text-red-500 mt-1">
                            Enter a valid 10-digit number
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs text-gray-600 block mb-1">
                          Preferred Delivery Date
                        </label>
                        <input
                          type="date"
                          min={new Date().toISOString().split("T")[0]}
                          {...register("deliveryDate", { required: true })}
                          className="w-full border rounded-md px-3 py-3 text-sm"
                        />
                        {errors.deliveryDate && (
                          <p className="text-xs text-red-500 mt-1">
                            Please select a delivery date
                          </p>
                        )}
                      </div>

                      <div>
                        <textarea
                          {...register("address", { required: true })}
                          placeholder="Delivery Address"
                          rows="3"
                          className="w-full border rounded-md px-3 py-3 text-sm"
                        />
                        {errors.address && (
                          <p className="text-xs text-red-500 mt-1">
                            Address is required
                          </p>
                        )}
                      </div>

                      <textarea
                        {...register("message")}
                        placeholder="Any message (quantity, date, etc.)"
                        rows="2"
                        className="w-full border rounded-md px-3 py-3 text-sm"
                      />

                      <button
                        type="submit"
                        className="w-full sticky bottom-0 pt-3 bg-clay text-white py-2 rounded-md text-sm font-medium hover:opacity-90"
                      >
                        Send Order via WhatsApp
                      </button>

                      <p className="text-xs text-gray-500 text-center">
                        WhatsApp will open to send your order details
                      </p>

                      <p className="text-xs text-gray-500 text-center">
                        We will contact you personally to confirm your order.
                      </p>
                    </form>
                  </div>
                ) : (
                  /* Success State */
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-10"
                  >
                    <div className="text-4xl mb-4">🙏</div>
                    <h4 className="text-xl mb-2">
                      Thank you for your interest!
                    </h4>
                    <p className="text-gray-600 mb-6">
                      Your order details have been shared via WhatsApp. We will
                      contact you shortly to confirm.
                    </p>

                    <button
                      onClick={closeModal}
                      className="bg-jaggery text-white px-6 py-2 rounded-md text-sm"
                    >
                      Close
                    </button>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
