// Fake verification API using setTimeout.
// Later you can replace these implementations with real HTTP calls.

export type VerificationMethod = "email" | "phone";

export const sendVerificationCode = (
  method: VerificationMethod,
  contact: string
): Promise<void> => {
  return new Promise((resolve) => {
    // Simulate network latency
    setTimeout(() => {
      // eslint-disable-next-line no-console
      console.log(`Fake API: sending OTP via ${method} to ${contact}`);
      resolve();
    }, 800);
  });
};

export const verifyCode = (
  _method: VerificationMethod,
  _contact: string,
  _code: string
): Promise<boolean> => {
  return new Promise((resolve) => {
    // Simulate network latency and success
    setTimeout(() => {
      // eslint-disable-next-line no-console
      console.log("Fake API: verifying OTP");
      resolve(true);
    }, 600);
  });
};


