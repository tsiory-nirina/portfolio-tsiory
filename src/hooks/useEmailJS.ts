"use client";

import { useState } from "react";

interface EmailFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function useEmailJS() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendEmail = async (data: EmailFormData) => {
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError(
        "Configuration EmailJS manquante. Ajoutez les variables d'environnement.",
      );
      return false;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const response = await fetch(
        "https://api.emailjs.com/api/v1.0/email/send",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              from_name: data.name,
              from_email: data.email,
              subject: data.subject,
              message: data.message,
            },
          }),
        },
      );

      if (!response.ok) {
        throw new Error(`EmailJS error: ${response.status}`);
      }

      setSuccess(true);
      return true;
    } catch {
      setError("Une erreur est survenue. Veuillez réessayer.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { sendEmail, loading, success, error, reset: () => setSuccess(false) };
}
