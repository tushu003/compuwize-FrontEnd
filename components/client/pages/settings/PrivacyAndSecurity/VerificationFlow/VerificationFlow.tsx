/* This component orchestrates the multi-step verification flow.
 * It is responsible for:
 * - step state (method -> contact -> otp -> success)
 * - calling the fake API to send & verify codes
 * - exposing a simple trigger API to the parent (open/close + callbacks)
 */

"use client";

import { useState } from "react";
import { Modal } from "./Modal";
import { MethodSelection } from "./MethodSelection";
import { ContactInput } from "./ContactInput";
import { OTPVerification } from "./OTPVerification";
import { SuccessMessage } from "./SuccessMessage";
import {
  sendVerificationCode,
  verifyCode,
  VerificationMethod,
} from "./fakeVerificationApi";
import CustomModal from "@/components/reusable/CustomModal";

type VerificationStep = "method" | "contact" | "otp" | "success";

type VerificationFlowProps = {
  isOpen: boolean;
  onClose: () => void;
  // Called right AFTER OTP is verified successfully.
  // Put your change-password API call here.
  onVerified?: () => void | Promise<void>;
};

export const VerificationFlow: React.FC<VerificationFlowProps> = ({
  isOpen,
  onClose,
  onVerified,
}) => {
  const [step, setStep] = useState<VerificationStep>("method");
  const [method, setMethod] = useState<VerificationMethod>("email");
  const [contact, setContact] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleReset = () => {
    setStep("method");
    setContact("");
    setMethod("email");
    setIsSubmitting(false);
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handleMethodSelect = (selected: VerificationMethod) => {
    setMethod(selected);
    setStep("contact");
  };

  const handleContactSubmit = async (value: string) => {
    setContact(value);
    setIsSubmitting(true);
    await sendVerificationCode(method, value);
    setStep("otp");
    setIsSubmitting(false);
  };

  const handleOtpVerify = async (code: string) => {
    setIsSubmitting(true);
    const ok = await verifyCode(method, contact, code);
    if (ok) {
      // Call parent hook to perform the actual password change.
      if (onVerified) {
        await onVerified();
      }
      // Only show success screen after change-password logic completes.
      setStep("success");
    }
    setIsSubmitting(false);
  };

  const handleBack = () => {
    if (step === "contact") {
      setStep("method");
    } else if (step === "otp") {
      setStep("contact");
    }
  };

  return (
    <CustomModal
      // closeButton={true}
      className="w-[92vw] max-w-[726px] rounded-2xl sm:w-auto"
      isOpen={isOpen}
      onClose={handleClose}
    >
      {step === "method" && (
        <MethodSelection onSelect={handleMethodSelect} onClose={handleClose} />
      )}

      {step === "contact" && (
        <ContactInput
          method={method}
          onContinue={handleContactSubmit}
          onBack={handleBack}
          onClose={handleClose}
          isSubmitting={isSubmitting}
        />
      )}

      {step === "otp" && (
        <OTPVerification
          method={method}
          contact={contact}
          onVerify={handleOtpVerify}
          onClose={handleClose}
          onBack={handleBack}
          onResend={() => sendVerificationCode(method, contact)}
          isSubmitting={isSubmitting}
        />
      )}

      {step === "success" && <SuccessMessage onClose={handleClose} />}
    </CustomModal>
  );
};
