import crypto from 'crypto';

const algorithm = 'aes-256-ctr';
const secretKey: string = process.env.NEXT_PUBLIC_STATS_SECRET_KEY || '';
const iv = crypto.randomBytes(16);

const encrypt = (text: string) => {
  const cipher = crypto.createCipheriv(algorithm, secretKey, iv);

  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);

  return {
    iv: iv.toString('hex'),
    content: encrypted.toString('hex')
  };
};

const decrypt = (hash: { iv: string; content: string }) => {
  const decipher = crypto.createDecipheriv(algorithm, secretKey, Buffer.from(hash.iv, 'hex'));

  const decrpyted = Buffer.concat([decipher.update(Buffer.from(hash.content, 'hex')), decipher.final()]);

  return decrpyted.toString();
};

function encodeBase64(input: string): string {
  return btoa(input);
}

// Decoding a base64 string
function decodeBase64(base64: string): string {
  return atob(base64);
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  let bytes = new Uint8Array(buffer);
  let len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary); // Use btoa to encode to base64
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  let binaryString = atob(base64);
  let len = binaryString.length;
  let bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

const encryptUtils = {
  encrypt,
  decrypt,
  encodeBase64,
  decodeBase64,
  arrayBufferToBase64,
  base64ToArrayBuffer
};
export default encryptUtils;
