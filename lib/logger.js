import chalk from 'chalk';

// Format: Pesan, Nomor pengirim, Di grup atau private message
function logMessage(command, sender, chatType) {
    const logText =
        `${chalk.blueBright('Pesan:')} ${chalk.green(command)} ` +
        `${chalk.blueBright('Dari:')} ${chalk.yellow(sender)} ` +
        `${chalk.blueBright('Di:')} ${chalk.magenta(chatType)}`;
    console.log(logText);
}

export { logMessage };