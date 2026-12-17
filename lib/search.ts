/**
 * 검색어를 Supabase(PostgREST) 필터에 안전하게 넣기 위해 다듬는다.
 * `,` `(` `)` `%` `\` 는 or()/ilike 문법에서 특수문자라 공백으로 바꾼다.
 */
export function normalizeKeyword(value?: string | null): string {
  if (!value) return "";
  return value
    .replace(/[%,()\\]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
}
