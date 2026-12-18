// Let the networking layer verify and spool the media. Avoid holding a complete
// JS ArrayBuffer while Web Crypto and the media element allocate their own copies.
export async function verifiedMediaBlob(url, sha256, type) {
  if (!/^[0-9a-f]{64}$/.test(sha256)) throw Error('Missing media fingerprint');
  const digest = btoa(String.fromCharCode(...sha256.match(/../g).map(pair=>parseInt(pair,16))));
  const request = new Request(url, {integrity:'sha256-'+digest});
  const response = await fetch(request);
  if (!response.ok) throw Error('Programme media unavailable');
  const blob = await response.blob();
  if (request.integrity !== 'sha256-'+digest) {
    // Older engines must still prove the asset before it becomes playable.
    const actual = await crypto.subtle.digest('SHA-256', await blob.arrayBuffer());
    if (btoa(String.fromCharCode(...new Uint8Array(actual))) !== digest) throw Error('Media fingerprint mismatch');
  }
  return blob.type === type ? blob : blob.slice(0,blob.size,type);
}
