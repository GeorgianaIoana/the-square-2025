/**
 * Web3Forms delivers form submissions to the club's inbox (contact@thesquarechessclub.com).
 * The access key is public by design: it only allows sending to the inbox it was created for.
 */
export const WEB3FORMS_ACCESS_KEY = "3a3bc6f4-794b-4588-9dc4-b5ea1eb8be5b";
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type Web3FormResult = { ok: true } | { ok: false; message?: string };

/** Send a set of fields; each key becomes a labelled line in the email. */
export async function submitWeb3Form(fields: Record<string, string>): Promise<Web3FormResult> {
  const formData = new FormData();
  formData.append("access_key", WEB3FORMS_ACCESS_KEY);
  for (const [key, value] of Object.entries(fields)) formData.append(key, value);
  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body: formData });
    const data = await response.json().catch(() => ({}));
    if (response.ok && data.success) return { ok: true };
    return { ok: false, message: data.message };
  } catch {
    return { ok: false };
  }
}
