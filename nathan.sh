#!/bin/bash

# ASCII Art for "Joo"
echo -e "\e[1;35m      ██╗ ██████╗  ██████╗ \e[0m"
echo -e "\e[1;35m      ██║██╔═══██╗██╔═══██╗\e[0m"
echo -e "\e[1;35m      ██║██║   ██║██║   ██║\e[0m"
echo -e "\e[1;35m ██╗  ██║██║   ██║██║   ██║\e[0m"
echo -e "\e[1;35m ╚█████╔╝╚██████╔╝╚██████╔╝\e[0m"
echo -e "\e[1;35m  ╚════╝  ╚═════╝  ╚═════╝ \e[0m"
echo -e "\e[1;32m      Welcome to Astralune Bot!\e[0m"
echo ""

echo "Di mana Kamu menjalankan bot ini?"
echo "1. Pterodactyl"
echo "2. Bun"
echo "3. Replit"
echo "4. Docker"
echo "5. Lainnya (Terminal Biasa)"

read -p "Pilih nomor [1-5]: " choice

case $choice in
    1)
        echo "Memulai bot untuk Pterodactyl..."
        npm i
        node index.js
        ;;
    2)
        echo "Memulai bot dengan Bun..."
        bun install
        bun index.js
        ;;
    3)
        echo "Memulai bot untuk Replit..."
        npm i
        node index.js
        ;;
    4)
        echo "Memulai bot untuk Docker..."
        npm i
        node index.js
        ;;
    5)
        echo "Memulai bot di terminal biasa..."
        npm i
        node index.js
        ;;
    *)
        echo "Pilihan tidak valid. Memulai dengan node biasa."
        npm i
        node index.js
        ;;
esac