# GameTDB for uFlow

Download missing front covers, full sleeves and game information for Wii U, Wii and GameCube directly from GameTDB. The installable plugin is one file, **GameTDB.ufplugin**.

**Compatibility:** requires a uFlow build with **Settings → General → Plugins** (media plugin API 1). The public 2026.12.2 build predates this menu. Plugin support is planned for the next uFlow release.

## Install on Wii U

1. Download **GameTDB.ufplugin** from the [plugin release](https://github.com/haimbilia/GameTDB-Plugin-for-uFlow/releases/latest). Choose the file with the `.ufplugin` extension.
2. Close uFlow. Copy that single file to **`SD:/wiiu/apps/uFlow/plugin-inbox/GameTDB.ufplugin`**. Create the `plugin-inbox` folder if necessary.
3. Open uFlow and go to **Settings → General → Plugins → Install plugin from SD**. Highlight **GameTDB.ufplugin** and press **A**. **GameTDB 1.0.0** will appear in the installed list.
4. Open **GameTDB → Settings**. Press **A** to switch **Front covers**, **Full sleeves**, or **Game metadata** on or off. All three start on. **B** returns to the previous menu.

## Download media

Open **Settings → Media → Download covers & metadata (GameTDB)**, or select the same action in the installed plugin's menu. The download runs while you browse. Select the active action again to cancel. Changes to the plugin settings take effect on the next run.

uFlow saves matching media in the first enabled folder for the game's media library, content type, platform or All Libraries, in that order. If a media kind has no enabled destination, add one under **Settings → Media**. Close Settings to let the library refresh. A repeat scan skips existing files. Virtual Console injections, install packages and generic file entries are skipped. GameTDB's coverage varies by title and region.

## Update or uninstall

To update, put the new file in the inbox and install it again. The installed plugin ID stays the same and your selections carry over. To remove it, open **Settings → General → Plugins → GameTDB → Uninstall**, then select **Uninstall GameTDB**. Downloaded media and preferences stay on the SD. You may also delete the inbox copy after installation.

## Build from source

Install Node.js with npm. In the repository root, run:

```sh
npm ci
npm run build
```

The build compiles `src/gametdb.ts` to portable Lua for the Wii U and writes **GameTDB.ufplugin** at the repository root. uFlow supplies the runtime. The source uses the [uFlow media plugin API](API.md).

To develop your own plugin, follow the [uFlow plugin developer guide](https://karotech.io/uflow/plugin-api/).

The feature and lookup rules are based on [quatric's original uFlow contribution](https://github.com/haimbilia/uFlow/pull/5). Cover artwork and database records are fetched from [GameTDB](https://www.gametdb.com/). The compiled program includes TypeScriptToLua helpers under the MIT license included in [THIRD-PARTY.txt](THIRD-PARTY.txt).
