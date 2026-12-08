const verificarSenha = (senha, senhaSalva) => {
  const [salt, hash] = senhaSalva.split(":");
  if (!salt || !hash) return false; // senha salva fora do formato salt:hash

  const hashSalvo = Buffer.from(hash, "hex");
  const novoHash = crypto.scryptSync(senha, salt, 64); // sem toString

  return hashSalvo.length === novoHash.length && crypto.timingSafeEqual(novoHash, hashSalvo);
};