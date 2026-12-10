import { FormEvent, useState } from "react";

import { leadsAPI } from "@/api/api-call";

type ContactStatus = "idle" | "loading" | "success" | "error";

const EMPTY_FORM = { name: "", phone: "", message: "" };

export const useContact = () => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    const response = await leadsAPI.createLead(form);

    if (response?.success) {
      setStatus("success");
      setFeedback(response.message || "Message sent successfully. We will contact you shortly.");
      setForm(EMPTY_FORM);
    } else {
      setStatus("error");
      setFeedback(response?.message || "Something went wrong. Please try again.");
    }
  };

  return {
    form,
    status,
    feedback,
    isSubmitting: status === "loading",
    handleChange,
    handleSubmit,
  };
};
