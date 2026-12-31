"use client";
import { useState } from "react";

export default function CopyEmail({ email }) {
  const [label, setLabel] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel("Select the address to copy");
    }
  }
  return <button type="button" className="button" onClick={copy}>{label}</button>;
}
