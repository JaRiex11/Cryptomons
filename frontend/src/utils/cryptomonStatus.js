export function isCryptomonDead(cryptomon) {
    return cryptomon?.isDead === true;
}

export function isCryptomonEvolving(cryptomon) {
    return BigInt(cryptomon?.evolutionEndsAt ?? 0) !== 0n;
}

export function isCryptomonReady(cryptomon) {
    return !!cryptomon &&
        !isCryptomonDead(cryptomon) &&
        !isCryptomonEvolving(cryptomon);
}