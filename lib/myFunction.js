export const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function react(sock, jid, key, emoji) {
    await sock.sendMessage(jid, {
        react: {
            text: emoji,
            key: key
        }
    });
}

export async function waitingReact(sock, jid, key) {
    const emojis = ["🕛", "🕒", "🕕", "🕘", "🕛", "🕧"];
    for (const emoji of emojis) {
        await react(sock, jid, key, emoji);
        await sleep(200);
    }
}

export async function successReact(sock, jid, key) {
    await react(sock, jid, key, "✅");
}

export async function errorReact(sock, jid, key) {
    await react(sock, jid, key, "❌");
}

export function getMessageText(m) {
    const message = m.message;
    if (!message) return '';

    return message.conversation ??
           message.extendedTextMessage?.text ??
           message.imageMessage?.caption ??
           message.videoMessage?.caption ??
           ''; // Selalu kembalikan string kosong jika tidak ada yang cocok
}