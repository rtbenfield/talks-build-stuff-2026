# Light-mode recording of the Firecracker snapshot-resume demo.
# See demo-steps.tape for prerequisites and the shared step script.

Output ../public/firecracker-demo-light.webm

Set Shell bash
Set FontSize 24
Set Width 1800
Set Height 800
Set Padding 24
# Matches the light terminal colors in ../setup/shiki.ts.
Set Theme { "name": "Prisma Light", "background": "#f5f5f5", "foreground": "#262626", "cursor": "#262626", "selection": "#b3f4f9", "black": "#262626", "red": "#d02344", "green": "#006772", "yellow": "#965100", "blue": "#4c51bf", "magenta": "#4c51bf", "cyan": "#006772", "white": "#555555", "brightBlack": "#646567", "brightRed": "#d02344", "brightGreen": "#006772", "brightYellow": "#965100", "brightBlue": "#4c51bf", "brightMagenta": "#4c51bf", "brightCyan": "#006772", "brightWhite": "#262626" }

Source demo-steps.tape
