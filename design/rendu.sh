#!/bin/bash
# usage: rendu.sh page [hauteur_tel]
D=C:/Users/tomto/arene-icademie/design; E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; mkdir -p /c/Users/tomto/arene-icademie/design/rendus
"$E" --headless=new --hide-scrollbars --window-size=1600,900 --virtual-time-budget=2500 --screenshot="$D/rendus/$1-pc.png" "file:///$D/$1.html" 2>/dev/null
"$E" --headless=new --hide-scrollbars --window-size=500,${2:-1100} --virtual-time-budget=2500 --screenshot="$D/rendus/$1-tel.png" "file:///$D/$1.html" 2>/dev/null
