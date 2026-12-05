"use client";

import { FormEvent } from "react";
import classNames from "classnames";
import { siteStyles as s } from "@/components/site";

/** Opens the visitor's email app with the message filled in. Inactive until an address is set. */
export function ContactForm({ email }: { email: string }) {
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email) return;
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const subject = `Conversation request from ${get("organization") || get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Organization: ${get("organization")}`,
      `Role: ${get("role")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className={s.panel} onSubmit={onSubmit}>
      <h2 className={s.h2} style={{ fontSize: 22 }}>
        Prefer to write?
      </h2>
      <div className={s.row}>
        <label className={s.field}>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className={s.field}>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>
      <div className={s.row}>
        <label className={s.field}>
          Organization
          <input name="organization" type="text" autoComplete="organization" />
        </label>
        <label className={s.field}>
          Role
          <input name="role" type="text" autoComplete="organization-title" />
        </label>
      </div>
      <label className={s.field}>
        How can we help?
        <textarea name="message" required />
      </label>
      <button type="submit" className={classNames(s.solid, s.submit)} disabled={!email}>
        Send message <span aria-hidden="true">→</span>
      </button>
      {!email && <p className={s.note}>[Email address to be confirmed]</p>}
    </form>
  );
}
