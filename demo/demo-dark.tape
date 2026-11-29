# Dark-mode recording of the Firecracker snapshot-resume demo.
# See demo-steps.tape for prerequisites and the shared step script.

Output ../public/firecracker-demo-dark.webm

Set Shell bash
Set FontSize 24
Set Width 1800
Set Height 800
Set Padding 24
# Matches the dark terminal colors in ../setup/shiki.ts.
Set Theme { "name": "Prisma Dark", "background": "#171717", "foreground": "#ededed", "cursor": "#ededed", "selection": "#00545d", "black": "#a1a1a1", "red": "#ff7682", "green": "#01d7e4", "yellow": "#f3c306", "blue": "#a3bffa", "magenta": "#a3bffa", "cyan": "#01d7e4", "white": "#c2c3c7", "brightBlack": "#a1a1a1", "brightRed": "#ff7682", "brightGreen": "#01d7e4", "brightYellow": "#f3c306", "brightBlue": "#a3bffa", "brightMagenta": "#a3bffa", "brightCyan": "#01d7e4", "brightWhite": "#ededed" }

Source demo-steps.tape
