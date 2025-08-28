export const handle = {
    command: ['ping', 'p'],
    help: ['ping'],
    tag: ['info'],
    run: async ({ sock, msg }) => {
        const startTime = Date.now();
        const sentMsg = await sock.sendMessage(msg.key.remoteJid, { text: 'Testing...' });
        const endTime = Date.now();
        const speed = endTime - startTime;
        await sock.sendMessage(msg.key.remoteJid, { 
            text: `*Pong!* 速度\n_Kecepatan Respon: ${speed} ms_`,
            edit: sentMsg.key 
        });
    }
};