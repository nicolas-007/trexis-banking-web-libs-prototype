export async function createPkcePair() {
  const rnd = crypto.getRandomValues(new Uint8Array(32));
  const verifier = base64UrlEncode(rnd);
  const challenge = await toChallenge(verifier);
  return { verifier, challenge };
}

function base64UrlEncode(bytes: Uint8Array) {
  let s = btoa(String.fromCharCode(...bytes));
  return s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function toChallenge(verifier: string) {
  const data = new TextEncoder().encode(verifier);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return base64UrlEncode(new Uint8Array(digest));
}

