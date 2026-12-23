/**
 * Company contact. Default: contact@ochanoshojuen.com (auto-reply + forward to info@).
 * Optional override: `NEXT_PUBLIC_CONTACT_EMAIL` (e.g. staging).
 */
export function getContactEmail(): string {
  const v = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim()
  if (v) return v
  return "contact@ochanoshojuen.com"
}

/**
 * Web3Forms のフォーム鍵（2026-12-23 作成・フォーム名「SHOJUEN HP Contact」）。
 * 公開してよい鍵（送信先を決めるだけで、管理画面には入れない）。受け取り先は Web3Forms の管理画面で設定する。
 * 差し替えたいときは `NEXT_PUBLIC_WEB3FORMS_KEY` で上書きできる。
 */
export function getWeb3FormsKey(): string {
  const v = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim()
  if (v) return v
  return "e018b619-861a-4224-ad48-db7627404a77"
}
