"use client";

import { useState } from "react";
import { useCreateUser } from "../hooks/use-create-user";

export function CreateUserForm() {
  const { mutate: handleCreateUser, isPending } = useCreateUser();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    handleCreateUser({
      name,
      email,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button disabled={isPending}>
        {isPending ? "Creating..." : "Create User"}
      </button>
    </form>
  );
}
