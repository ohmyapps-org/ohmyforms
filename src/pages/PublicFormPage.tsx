import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { FormEmbed } from "../components/renderer/FormEmbed";
import { api } from "../lib/api";
import type { FormSchema } from "../types/form";

export function PublicFormPage() {
  const { formId } = useParams<{ formId: string }>();
  const [form, setForm] = useState<FormSchema | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!formId) return;
    api
      .getForm(formId)
      .then(setForm)
      .catch(() => setForm(null))
      .finally(() => setLoading(false));
  }, [formId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-svh">
        <p className="text-navy/40 font-light">Loading...</p>
      </div>
    );
  }

  if (!form) {
    return (
      <div className="flex flex-col items-center justify-center min-h-svh gap-2 text-center">
        <p className="text-navy/40 font-light">Form not found</p>
        <Link to="/" className="text-blue text-sm hover:underline">
          Go home
        </Link>
      </div>
    );
  }

  const branding = form.branding;
  const fontFamily = branding?.fontFamily ?? "DM Sans";
  const logoUrl = branding?.logoUrl;

  return (
    <div className="min-h-svh bg-white flex flex-col" style={{ fontFamily }}>
      {/* Header */}
      <header className="px-8 py-3 border-b border-rule flex items-center justify-between">
        {logoUrl ? (
          <img src={logoUrl} alt="Logo" className="h-6 w-auto object-contain" />
        ) : (
          <span className="label-meta text-mid/50">OhMyForms</span>
        )}
        <span className="font-light text-xs text-navy/40 truncate max-w-xs">{form.title}</span>
      </header>

      <div className="tick-rule w-full" />

      <div className="flex-1">
        <FormEmbed form={form} />
      </div>

      <div className="tick-rule-sm w-full" />
      <footer className="py-3 border-t border-rule flex items-center justify-center gap-3">
        <div className="h-px w-8 bg-rule" />
        <span className="label-meta text-navy/25">Powered by OhMyForms</span>
        <div className="h-px w-8 bg-rule" />
      </footer>
    </div>
  );
}
