# GameTDB media provider reference

GameTDB 1.0.0 uses the original media-provider format described below. Media downloads are an optional capability of the uFlow plugin API. For menu commands, settings, library access, saved data, and the current provider format, see the [uFlow plugin developer guide](https://karotech.io/uflow/plugin-api/).

An installable file is named `*.ufplugin`, starts with the ASCII line `-- uFlow media plugin 1` and a newline, and contains a Lua 5.4 program that returns a descriptor table. Programs are portable across host previews and Wii U. Maximum package size is 256 KiB. The runtime loads text chunks, limits memory and execution per callback, and provides base, string, table and math operations. Filesystem and networking are managed by uFlow.

## Descriptor

| Field | Value |
| --- | --- |
| api | Integer 1 |
| id | Stable lowercase letters, digits or hyphens, up to 64 characters |
| name, version, action | Installed name, display version and Media menu label |
| domains | List of up to eight HTTPS hostnames the provider uses |
| record, key | XML record tag and direct child tag containing its lookup ID |
| settings | Optional ordered list of up to 16 boolean options with id, label and enabled (default) |

## Callbacks

- `identify(platform, titleId, productCode, companyCode)` returns the lookup ID, or an empty string to skip the game. Platform is `wiiu`, `wii` or `gamecube`. The title ID is lowercase. Product/company fields come from Wii U title metadata.
- `artwork(platform, lookupId, kind, language)` returns an ordered list of up to 12 image URLs. Kind is `front` or `sleeve`. Return an empty list to skip. Language is the console language tag, such as `en`, `fr`, `zhs` or `zht`.
- `database(platform)` returns an HTTPS URL for a ZIP whose first entry is an XML database, or an empty string to skip metadata. uFlow downloads each distinct URL once per pass and streams XML records from that entry.
- `metadata(language)` returns a table of optional string fields: `title`, `description`, `developer`, `publisher`, `genres`, `region`, `age_rating`, `release_date`, `max_players`.

## Host functions

`isEnabled(id)` reads the option snapshot for this run. During the metadata callback, `xmlText(field)` reads direct child text and `xmlAttr(field, attribute)` reads a child attribute. `xmlLocalized(group, attribute, value, field)` reads a field from the first matching group with a value for that field. Pass an empty value to accept any locale. Missing values are empty strings.

uFlow manages progress, cancellation, destination selection, SD writes, refresh, package installation and settings. Removing a plugin unregisters its action. The app never passes a Karo Cloud account or credentials to the plugin.
