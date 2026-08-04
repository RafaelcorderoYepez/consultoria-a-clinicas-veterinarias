import { useState } from "react";
import { Lock } from "lucide-react";
import { Field, PrimaryButton, TextInput } from "./ui-kit";

export const ADMIN_EMAIL = "consultor@vetconsult.cl";
export const ADMIN_PASSWORD = "consultor2026";

export function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      setError("");
      onSuccess();
    } else {
      setError("Credenciales inválidas.");
    }
  };

  return (
    <div className="mx-auto w-full max-w-sm px-4 py-16">
      <form onSubmit={submit} className="surface-card space-y-4 p-8">
        <div className="flex size-11 items-center justify-center rounded-lg bg-primary/12 text-primary">
          <Lock className="size-5" />
        </div>
        <div>
          <h2 className="text-2xl">Acceso consultor</h2>
          <p className="mt-1 text-sm text-muted-foreground">Ingrese sus credenciales para revisar diagnósticos.</p>
        </div>
        <Field label="Email">
          <TextInput type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={ADMIN_EMAIL} />
        </Field>
        <Field label="Contraseña">
          <TextInput type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </Field>
        {error ? <p className="text-sm font-semibold text-destructive">{error}</p> : null}
        <PrimaryButton className="w-full" type="submit">
          Entrar
        </PrimaryButton>
        <p className="text-center text-xs text-muted-foreground">
          Demo: {ADMIN_EMAIL} / {ADMIN_PASSWORD}
        </p>
      </form>
    </div>
  );
}
