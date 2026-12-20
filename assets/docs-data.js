window.NVLL_DOCS = {
  "generated": "2026-12-20T21:11:09.116Z",
  "apps": [
    {
      "id": "launcher",
      "name": "nvll Launcher",
      "shortDescription": "The nvll app shelf for Windows, with a refreshed near-black and grey look. Two tabs: Home with the clock, date, greeting, widgets and Continue where you left off, and Apps with one list of all 19 shelf apps including nvll Browser. Local profiles, offline shelf, Data and storage meter, clipboard history, backups, Go back rollback, crash rescue, themes and shared monochrome icons.",
      "version": "0.8.0",
      "size": "69.4 MB",
      "sizeKind": "installer",
      "platform": "Windows x64",
      "href": "launcher.html",
      "guide": {
        "firstStart": [
          "Run the setup file. Keep the default install folder, or choose Browse to pick another folder.",
          "Untick Create a desktop shortcut or Launch nvll Launcher after installation if you do not want them.",
          "Choose Install. When the setup shows Installed. The launcher is ready, choose Close.",
          "Start nvll Launcher from the Start menu if the setup did not start it. It opens on Home with the clock, date and greeting.",
          "Choose Apps at the top to see the shelf. No app is installed at first. nvll Browser is a normal shelf app: choose Get on its tile to install it."
        ],
        "basicJob": {
          "title": "Install and open an app from the shelf",
          "steps": [
            "Choose Apps at the top of the launcher. One list shows every app on the shelf, including nvll Browser.",
            "Find the app tile in the list. Type in Search apps to filter it if you need to.",
            "Choose Get on the tile. The tile shows a progress bar and the current step.",
            "Wait for the status line to say that the app is installed. The tile now shows the installed version and an Open button.",
            "Choose Open. The app starts from its own folder as its own window."
          ]
        },
        "tasks": [
          {
            "title": "Use the Home widgets and Continue where you left off",
            "steps": [
              "Open nvll Launcher. It opens on Home with the clock, date and greeting, and cards below for Clock, Tasks, Downloads and now playing. Choose Apps at the top for the one list of shelf apps.",
              "Open nvll Player with a file or nvll Video with a project to make the Now playing card appear. Click Play or Pause on the card.",
              "Add tasks in nvll Tasks and start a download in nvll Browser to see the Tasks and Downloads cards update.",
              "Leave apps open, close the launcher and start it again. Choose Continue where you left off on the banner to reopen those apps.",
              "Choose Settings on Home to turn Continue where you left off off, or choose Open theme settings to change theme and accent hue in nvll Settings."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Install nvll Browser and open a saved site in a clean frame",
            "steps": [
              "Choose Apps at the top of nvll Launcher. One list shows every shelf app, including nvll Browser.",
              "Choose Get on the nvll Browser tile, wait for the install, then choose Open. nvll Browser opens in its own window with its full feature set.",
              "Open nvll Sites and click a saved site tile. The site opens in nvll Browser in a clean frame with no browser bars and a small bar with the site name.",
              "Choose Back to Sites in the small bar to return to nvll Sites."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Update an app",
            "steps": [
              "Look for a small dot on the tile. It means a newer version is on the shelf.",
              "Close the app if it is running. An update stops and asks you to close the app first.",
              "Choose Update, then the version number on the tile. The tile shows download and unpack progress.",
              "Choose Open when the update finishes."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Remove an app from this PC",
            "steps": [
              "Choose Remove on the app tile.",
              "Choose Remove again to confirm, or choose Keep to cancel. Only the folder for this app is deleted.",
              "If the app used a shared pack and no other app uses it, choose Remove pack in the banner that appears, or choose Keep to keep the pack."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Check for updates at a different time",
            "steps": [
              "Choose Check now at the top right of the shelf to check at any time.",
              "To turn the hourly check on or off, choose the gear button, then tick or untick Check for updates on launch and every hour.",
              "Choose Done. The launcher still loads the shelf when it starts, and Check now still works when the setting is off."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Use the tray icon and quit",
            "steps": [
              "Choose the X button to hide the window. The launcher keeps running in the tray.",
              "Click the tray icon once to open the shelf again.",
              "Right-click the tray icon to open the tray menu. It has Open nvll Launcher, Check for updates now and Quit nvll Launcher.",
              "Choose Quit nvll Launcher from the tray menu, or from Settings, to stop the launcher completely."
            ],
            "anchor": "task-6"
          },
          {
            "title": "Update nvll Launcher itself",
            "steps": [
              "Wait for the update bar above the shelf. It appears when the site lists a newer launcher version.",
              "Choose the Update button on the bar. The launcher downloads the setup file and checks its size and SHA-256.",
              "When the check passes, the setup closes the old copy and starts the new one. Your installed apps stay in place."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Remove nvll Editor from the Open with list",
            "steps": [
              "Choose the gear button to open Settings.",
              "Find the Open with row and choose Remove.",
              "Read the status line in Settings. Then choose Done."
            ],
            "anchor": "task-8"
          },
          {
            "title": "Use clipboard history",
            "steps": [
              "Copy text in the launcher, nvll Browser or a nvll app. nvll keeps the last 20 copied text items in a local file.",
              "Choose the clipboard button in the title bar or press Ctrl+Shift+V to open Clipboard history.",
              "Type in the search box to filter the list. Choose Copy on an item to put it back on the clipboard.",
              "Choose Pin to keep an item at the top. Choose Clear all to empty the history.",
              "Passwords from the vault and password fields are never recorded."
            ],
            "anchor": "task-9"
          },
          {
            "title": "Back up and restore the shelf",
            "steps": [
              "Choose the gear button to open Settings and find the Backups section.",
              "Read what is included: settings, themes and icon choice, shortcuts and saved tab workspaces, sites, notes, tasks, bookmarks, history, reading list, session, downloads and vault data when it can be copied safely.",
              "Choose Back up now. nvll writes one dated zip in %LOCALAPPDATA%\\nvll\\profiles\\<profile-id>\\data\\backups and keeps the last 7 backups. It also takes one automatic backup each day.",
              "Choose Restore, pick a backup from the list and read the confirm. Choose Yes, restore to write the files back. Current data is saved to a safety backup first."
            ],
            "anchor": "task-10"
          },
          {
            "title": "Go back to an older version of an app",
            "steps": [
              "Open Settings and look at Installed apps and Go back. Each app row shows its version and how many kept copies exist.",
              "nvll keeps the last two versions of each installed app. When an older kept copy exists, the row has a Go back button.",
              "Close the app if it is open. Choose Go back, read the confirm and choose Go back now.",
              "The older version becomes the active copy and the app data stays as it is."
            ],
            "anchor": "task-11"
          },
          {
            "title": "Recover after nvll closes unexpectedly",
            "steps": [
              "If the launcher, nvll Browser or another app stops by itself, nvll writes a short local crash note with the version, time and last activity.",
              "Start nvll Launcher again. A card says nvll closed unexpectedly and asks Reopen what you had.",
              "Choose Continue to reopen the apps that were open, or Dismiss to start fresh.",
              "In nvll Browser, choose Restore session on its restore bar to reopen the browser tabs. If a page stops, nvll Browser writes a page crash note and reloads the page."
            ],
            "anchor": "task-12"
          },
          {
            "title": "See what uses disk space and clear it",
            "steps": [
              "Choose the gear button to open Settings and find Data and storage.",
              "Read the total line. It shows all nvll data, saved site data, and the number of app folders and saved sites.",
              "Each row shows an app data folder or a saved site, its size and a small bar. Choose Clear to remove its data.",
              "Read the confirm. It names the exact folder or site. Choose Clear now to continue, or Cancel to keep everything.",
              "Clear app data deletes the files in the named folder only. Clear site data deletes cookies, local site data and any offline copy for that site only."
            ],
            "anchor": "task-13"
          },
          {
            "title": "Keep a page or a saved site offline",
            "steps": [
              "Open a page in nvll Browser, choose the reading list button, then choose Keep this page offline. Or open nvll Sites and choose Keep offline on a saved site tile.",
              "nvll saves the title, text and links locally. Distant images, scripts and logins are not saved.",
              "With no network, open the page in nvll Browser or click the saved site tile. The site opens in nvll Browser in a clean frame with an Offline copy badge. When online, it opens live.",
              "Open Settings and find Offline shelf to see each offline item with its size. Choose Remove to delete one."
            ],
            "anchor": "task-14"
          },
          {
            "title": "Add profiles and switch in one click",
            "steps": [
              "Choose the gear button to open Settings and find Profiles.",
              "Type a name such as Guest in New profile name and choose Add profile. Each profile gets its own folder under the nvll data folder.",
              "Choose Switch on a profile row, or click the avatar button in the title bar and choose a profile. The tray menu also lists the profiles. The launcher reloads with the chosen profile.",
              "Each profile has its own settings, theme, apps list, tabs and saved workspaces, notes, tasks, sites, clipboard history, history, bookmarks and vault.",
              "Existing nvll data becomes the Default profile when you upgrade. Profiles have no passwords. This is not security against someone on the same Windows account."
            ],
            "anchor": "task-15"
          }
        ]
      },
      "groups": [
        {
          "name": "Home and Apps tabs",
          "anchor": "group-home-and-apps-tabs",
          "items": [
            {
              "name": "Two tabs: Home and Apps",
              "what": "The title bar has two tabs: Home and Apps. Home shows the clock, date, greeting and widgets. Apps shows the shelf with every app. There is no Browser tab in the launcher on Windows; nvll Browser is a normal downloadable app on the shelf.",
              "how": "Choose Home or Apps at the top of the launcher window. nvll Launcher opens on Home.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-1"
            },
            {
              "name": "One list of all apps",
              "what": "The Apps tab shows one grid of every app on the shelf, including nvll Browser, nvll Notes, nvll Files, nvll Editor, nvll Terminal, nvll Compress, nvll Home, nvll Today, nvll Search, nvll Sites, nvll Phone and nvll Video. There is no separate group or heading for computer-only apps.",
              "how": "Choose Apps at the top, then scroll the grid or type in Search apps.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-2"
            },
            {
              "name": "Install nvll Browser from the shelf",
              "what": "nvll Browser is a normal app on the shelf, with its own version and release. Choose Get on its tile to download and install it, then choose Open. nvll Sites opens saved sites in nvll Browser.",
              "how": "Open Apps, find nvll Browser and choose Get. When it is installed, choose Open.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-3"
            }
          ]
        },
        {
          "name": "Home and restore",
          "anchor": "group-home-and-restore",
          "items": [
            {
              "name": "Home view",
              "what": "The launcher opens on Home. It shows a large clock and date, a greeting line, and a widgets strip with the clock card, today's open Tasks, nvll Browser download progress and a now playing card when nvll Player or nvll Video is open.",
              "how": "Start nvll Launcher. It opens on Home. Choose Home or Apps at the top to switch tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-4"
            },
            {
              "name": "Now playing controls",
              "what": "When nvll Player or nvll Video is open, the card shows the current file or project, Play or Pause, and Previous and Next for a Player playlist.",
              "how": "Open a file in nvll Player or a project in nvll Video, then click Play or Pause on the Home card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-5"
            },
            {
              "name": "Tasks and downloads cards",
              "what": "The Tasks card counts open tasks for today and earlier from nvll Tasks. The Downloads card shows active nvll Browser downloads with a progress bar and percentage.",
              "how": "Read the cards on Home, or choose Open Tasks to start nvll Tasks.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-6"
            },
            {
              "name": "Continue where you left off",
              "what": "On start, the launcher offers to reopen the apps that were open last time. A crash still keeps the last session and marks it as unexpected. nvll Browser keeps its own session restore for its tabs. The setting is on by default.",
              "how": "Choose Continue where you left off on the banner, or Dismiss to ignore it. Turn the setting off in the launcher Settings card or in nvll Settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-7"
            },
            {
              "name": "Shared app icons",
              "what": "Every app tile, Home quick app and the tray icon use the shared 16x16 monochrome glyph from shared/icons/nvll-app-icons.json.",
              "how": "Look at the app tiles in the Apps view, the quick app tiles on Home, and the notification area tray icon.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-8"
            },
            {
              "name": "Window size, position and monitor",
              "what": "Each app window, including the launcher, reopens at the size and position it last had on the same monitor. If that monitor is gone, the window moves to the main screen.",
              "how": "Move or resize an app window, close it, then open it again.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-9"
            }
          ]
        },
        {
          "name": "Shelf and window",
          "anchor": "group-shelf-and-window",
          "items": [
            {
              "name": "Shelf grid",
              "what": "The Apps tab shows one list of all 19 shelf apps, including nvll Browser, Notes, Files, Editor, Terminal, Compress, Home, Today, Search, Sites, Phone and the rest. Nothing is under a separate group, and every app installs the same way.",
              "how": "Open nvll Launcher and choose Apps at the top.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-10"
            },
            {
              "name": "Search apps",
              "what": "Filters the tiles as you type. It matches the app name and the app description. A count such as 2 of 5 appears beside the box.",
              "how": "Type in the Search apps box at the top of the shelf.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-11"
            },
            {
              "name": "Clear search",
              "what": "Empties the search box and shows the full shelf again.",
              "how": "Choose the X button inside the Search apps box, or choose Clear search in the No apps match card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-12"
            },
            {
              "name": "Tile details",
              "what": "Each tile shows the app name, its version, a short description, and either the download size and architecture or the installed version. A dot on the tile means an update is available.",
              "how": "Look at the tile on the shelf.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-13"
            },
            {
              "name": "Shelf summary",
              "what": "The line under the Apps heading shows how many apps are on the shelf, how many are installed and how many updates are ready. The footer shows the installed app count and the apps folder.",
              "how": "Read the line under Apps and the footer at the bottom of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-14"
            },
            {
              "name": "Check now",
              "what": "Fetches the catalogue from the nvll site again and updates the tiles. The text beside the button shows the last check time, or Could not check when a check fails.",
              "how": "Choose Check now at the top right of the shelf.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-15"
            },
            {
              "name": "Move the window",
              "what": "Moves the window when you drag the title bar.",
              "how": "Drag the nvll launcher title bar with the left mouse button.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-16"
            },
            {
              "name": "Maximize or restore the window",
              "what": "Switches the window between maximized and its normal size.",
              "how": "Double-click the title bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-17"
            },
            {
              "name": "Minimize",
              "what": "Sends the window to the taskbar.",
              "how": "Choose the minimize button in the title bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-18"
            },
            {
              "name": "Close to the tray",
              "what": "Hides the window and keeps the launcher running in the tray. The first time, a tray notification says that the launcher is still running.",
              "how": "Choose the X button in the title bar, or close the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-19"
            },
            {
              "name": "One instance",
              "what": "If nvll Launcher is already running, starting it again does not open a second copy. The running window comes to the front.",
              "how": "Start nvll Launcher while it is already open or in the tray.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-20"
            },
            {
              "name": "Start in the tray",
              "what": "Starts the launcher without showing the window. It waits in the tray.",
              "how": "Start the program with the --tray option, or turn on Start with Windows, in the tray in Settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-21"
            }
          ]
        },
        {
          "name": "Shelf states and errors",
          "anchor": "group-shelf-states-and-errors",
          "items": [
            {
              "name": "Reading the shelf",
              "what": "Shows a card while the catalogue loads for the first time.",
              "how": "Open the launcher while the catalogue is still loading.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-22"
            },
            {
              "name": "Empty shelf",
              "what": "Shows The shelf is empty. when the catalogue lists no apps. The Check again button loads the catalogue again.",
              "how": "Choose Check again in the empty shelf card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-23"
            },
            {
              "name": "No apps match",
              "what": "Shows this card when a search finds no app. Clear search shows the whole shelf again.",
              "how": "Choose Clear search in the card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-24"
            },
            {
              "name": "The shelf could not load",
              "what": "Shows the offline card when the catalogue cannot be fetched and no tiles are shown. It shows the reason, the time of the try, and a Try again button. Installed apps still work.",
              "how": "Choose Try again in the offline card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-25"
            },
            {
              "name": "Check failed with tiles shown",
              "what": "Shows a banner with the reason and keeps the apps from the last check on the shelf.",
              "how": "Let Check now or the hourly check fail while tiles are already on the shelf.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-26"
            }
          ]
        },
        {
          "name": "App tiles",
          "anchor": "group-app-tiles",
          "items": [
            {
              "name": "Get",
              "what": "Downloads the app ZIP, checks its size and SHA-256, unpacks it and installs it to its own folder. The tile shows a progress bar with the percentage and the current step, such as Downloading, Checking the download, Unpacking or Finishing.",
              "how": "Choose Get on the app tile.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-27"
            },
            {
              "name": "Update",
              "what": "Downloads the newer version and replaces the installed one. If the app is running, the tile asks you to close it first. After the update, a note tells you if an older version folder is still there.",
              "how": "Choose Update <version> on the tile, or choose Update to <version> in the tile right-click menu.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-28"
            },
            {
              "name": "Open",
              "what": "Starts the installed app from its own folder.",
              "how": "Choose Open on the tile, or choose Open in the tile right-click menu.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-29"
            },
            {
              "name": "Remove",
              "what": "Starts the remove step. The tile asks for confirmation with Keep and Remove buttons. Confirm removes only the apps folder for this app. For nvll Editor, it also removes the Open with entries first.",
              "how": "Choose Remove on the tile or Remove from this PC in the right-click menu, then choose Remove again to confirm or Keep to cancel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-30"
            },
            {
              "name": "Try again",
              "what": "If a download or install fails, the tile shows the reason and the Get button changes to Try again. Choosing it starts the same install again.",
              "how": "Choose Try again on the tile after a failed install or update.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-31"
            },
            {
              "name": "Get pack",
              "what": "Downloads a shared pack that an installed app needs but does not have, such as the media tools pack. One copy of a pack serves every app that needs it.",
              "how": "Choose Get pack on the tile when it appears. The tile shows Needs the shared <name> pack.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-32"
            },
            {
              "name": "Shared pack offer",
              "what": "When you remove the last app that uses a shared pack, a banner offers Remove pack or Keep. Remove pack deletes the pack folder. Keep leaves it for a later install.",
              "how": "Remove the last app that uses the pack, then choose Remove pack or Keep in the banner above the shelf.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-33"
            },
            {
              "name": "Tile right-click menu",
              "what": "A menu with the actions that apply to the tile now: Open, Update to <version>, Remove from this PC, Reveal folder in Explorer and Copy version. Items that cannot run are left out.",
              "how": "Right-click the app tile.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-34"
            },
            {
              "name": "Reveal folder in Explorer",
              "what": "Opens the installed version folder for the app in File Explorer.",
              "how": "Right-click the app tile, then choose Reveal folder in Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-35"
            },
            {
              "name": "Copy version",
              "what": "Copies the installed version, or the catalogue version when the app is not installed, to the clipboard.",
              "how": "Right-click the app tile, then choose Copy version.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-36"
            }
          ]
        },
        {
          "name": "Updates and notifications",
          "anchor": "group-updates-and-notifications",
          "items": [
            {
              "name": "Automatic app update check",
              "what": "Checks the catalogue on launch and every hour. When a newer version appears, the tile gets a dot and, if the launcher was already running, a tray notification appears.",
              "how": "Leave Check for updates on launch and every hour ticked in Settings.",
              "setting": "Check for updates on launch and every hour",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-37"
            },
            {
              "name": "Update notification",
              "what": "Shows a tray notification with the name of the app or the count of apps that have a new version. One notification shows for each app version.",
              "how": "Wait for an update to appear while the launcher is running, or after a manual check.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-38"
            },
            {
              "name": "Launcher update bar",
              "what": "Appears above the shelf when the site lists a newer nvll Launcher version. The button shows Update <version>. It downloads the setup, checks its size and SHA-256, starts the setup, then closes the old copy.",
              "how": "Choose Update <version> on the bar above the shelf.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-39"
            }
          ]
        },
        {
          "name": "Tray icon and tray menu",
          "anchor": "group-tray-icon-and-tray-menu",
          "items": [
            {
              "name": "Tray icon",
              "what": "Shows the launcher in the Windows notification area and keeps the launcher running when the window is hidden. The icon returns after Explorer restarts.",
              "how": "The icon appears when nvll Launcher starts.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-40"
            },
            {
              "name": "Open from the tray",
              "what": "Shows the shelf window and brings it to the front.",
              "how": "Click the tray icon once, or right-click it and choose Open nvll Launcher.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-41"
            },
            {
              "name": "Check for updates now",
              "what": "Checks the catalogue for new app versions straight away.",
              "how": "Right-click the tray icon, then choose Check for updates now.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-42"
            },
            {
              "name": "Quit from the tray",
              "what": "Closes the launcher, saves settings and removes the tray icon.",
              "how": "Right-click the tray icon, then choose Quit nvll Launcher.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-43"
            },
            {
              "name": "Tray menu keys",
              "what": "The tray menu takes keyboard focus. Escape closes it, and clicking elsewhere closes it.",
              "how": "Right-click the tray icon, then press Escape or click elsewhere.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-44"
            }
          ]
        },
        {
          "name": "Settings",
          "anchor": "group-settings",
          "items": [
            {
              "name": "Open Settings",
              "what": "Opens the Settings card over the shelf. It shows the launcher version and architecture.",
              "how": "Choose the gear button in the title bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-45"
            },
            {
              "name": "Check for updates on launch and every hour",
              "what": "Turns the hourly update check on or off and saves the choice. When off, the hourly check stops. The shelf still loads at launch, and Check now still works.",
              "how": "Settings, then tick or untick Check for updates on launch and every hour.",
              "setting": "Check for updates on launch and every hour",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-46"
            },
            {
              "name": "Start with Windows, in the tray",
              "what": "Adds or removes a per-user Windows startup entry that starts the launcher with --tray when you sign in. The box shows the current startup state each time Settings opens.",
              "how": "Settings, then tick or untick Start with Windows, in the tray.",
              "setting": "Start with Windows, in the tray",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-47"
            },
            {
              "name": "Theme",
              "what": "Shows the current theme. The launcher always follows the Windows light or dark setting and changes when Windows changes.",
              "how": "Settings, then read the Theme row. Change Windows theme in Windows Settings to switch.",
              "setting": "Theme",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-48"
            },
            {
              "name": "Remove Open with entries",
              "what": "Removes the nvll Editor entries from the Windows Open with list. A status line in Settings says if it worked. nvll Editor adds the entries again when you install it from the shelf.",
              "how": "Settings, then choose Remove in the Open with row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-49"
            },
            {
              "name": "Quit nvll Launcher",
              "what": "Closes the launcher fully and removes the tray icon.",
              "how": "Settings, then choose Quit nvll Launcher.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-50"
            },
            {
              "name": "Close Settings",
              "what": "Closes the Settings card and returns to the shelf.",
              "how": "Choose Done, choose the X button, click outside the card, or press Escape.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-51"
            }
          ]
        },
        {
          "name": "Keyboard shortcuts",
          "anchor": "group-keyboard-shortcuts",
          "items": [
            {
              "name": "Focus the search box",
              "what": "Moves the cursor to the Search apps box and selects its text.",
              "how": "Press Ctrl+F in the launcher window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-52"
            },
            {
              "name": "Focus the search box with a slash",
              "what": "Moves the cursor to the Search apps box when you are not typing in a text box.",
              "how": "Press / in the launcher window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-53"
            },
            {
              "name": "Escape",
              "what": "Closes Settings when it is open. Otherwise it clears the search box when it has text.",
              "how": "Press Escape in the launcher window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-54"
            }
          ]
        },
        {
          "name": "Installer and removal",
          "anchor": "group-installer-and-removal",
          "items": [
            {
              "name": "Setup window",
              "what": "Shows the install folder, a Browse button, two checkboxes and the Install and Cancel buttons. It installs for the current user without administrator rights.",
              "how": "Run nvll-launcher-<version>-x64-setup.exe.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-55"
            },
            {
              "name": "Install folder",
              "what": "Sets the folder for the launcher program. The default is %LOCALAPPDATA%\\Programs\\nvll Launcher.",
              "how": "Type in the Install folder box in the setup, or choose Browse.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-56"
            },
            {
              "name": "Create a desktop shortcut",
              "what": "Adds a desktop shortcut when ticked. It is not ticked by default.",
              "how": "Tick or untick Create a desktop shortcut in the setup.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-57"
            },
            {
              "name": "Launch nvll Launcher after installation",
              "what": "Starts the launcher when the setup finishes. It is ticked by default.",
              "how": "Tick or untick Launch nvll Launcher after installation in the setup.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-58"
            },
            {
              "name": "Silent install options",
              "what": "The setup takes these options: /S for silent mode, /D=<path> for the install folder, /LAUNCH=0 to skip the start after install, /NOSTARTMENU to skip the Start menu shortcut, /NODESKTOP to skip the desktop shortcut and /NOREG to skip the uninstall registry entry.",
              "how": "Run the setup file from a command prompt with the options, for example nvll-launcher-0.2.7-x64-setup.exe /S /LAUNCH=0.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-59"
            },
            {
              "name": "Remove nvll Launcher",
              "what": "Opens a removal window with a Remove button and a Cancel button. The launcher, its shortcuts and its registry entry are removed. Installed nvll apps and browser data stay.",
              "how": "Run nvll-uninstall.exe, or open Windows Settings, Installed apps, find nvll Launcher and choose Uninstall.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-60"
            },
            {
              "name": "Also remove launcher settings",
              "what": "When ticked in the removal window, deletes the launcher settings folder. Installed apps stay.",
              "how": "Tick Also remove launcher settings in the removal window, then choose Remove. From a command prompt, run nvll-uninstall.exe with the /DATA option.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-61"
            },
            {
              "name": "Data folders",
              "what": "nvll keeps profile data in %LOCALAPPDATA%\\nvll\\profiles\\<profile-id>\\data. For the Default profile this is %LOCALAPPDATA%\\nvll\\profiles\\default\\data, with launcher settings in launcher, installed apps in apps, shared packs in packs and logs in logs. The profile registry is %LOCALAPPDATA%\\nvll\\profiles.json.",
              "how": "Open the folders in File Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-62"
            }
          ]
        },
        {
          "name": "Command line and environment",
          "anchor": "group-command-line-and-environment",
          "items": [
            {
              "name": "--install <app-id>",
              "what": "Loads the real shelf, then installs one app from it and prints the progress. Add --report <path> to write a JSON report. The command exits with 0 on success.",
              "how": "Run nvll-launcher.exe --install nvll-video --report report.json.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-63"
            },
            {
              "name": "NVLL_LAUNCHER_DATA_DIR, NVLL_LAUNCHER_APPS_DIR and NVLL_LAUNCHER_PACKS_DIR",
              "what": "Environment variables that override the launcher data folder, the apps folder and the packs folder.",
              "how": "Set the variables before you start nvll Launcher.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-64"
            }
          ]
        },
        {
          "name": "Clipboard history, backups and crash rescue",
          "anchor": "group-clipboard-history-backups-and-crash-rescue",
          "items": [
            {
              "name": "Clipboard history",
              "what": "A launcher panel that keeps the last 20 copied text items from nvll copy actions, including text copied in nvll Browser, in a local file. Items can be pinned, searched, copied again and cleared. Vault passwords and password fields are never recorded.",
              "how": "Choose the clipboard button in the title bar, or press Ctrl+Shift+V.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-65"
            },
            {
              "name": "Backups",
              "what": "Settings saves a dated zip of settings, themes and icon choice, shortcuts, saved tab workspaces, sites, notes, tasks, bookmarks, history, reading list, session, downloads, and vault.dat or logins.dat when they can be copied safely. nvll keeps the last 7 backups and takes one automatic backup each day. Restore lists the backups and asks first.",
              "how": "Open Settings, find Backups, choose Back up now or Restore.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-66"
            },
            {
              "name": "Go back rollback",
              "what": "nvll keeps the last two versions of each installed app. Settings shows every app with its version and kept copy count. Go back asks first, switches to the older kept copy and keeps app data.",
              "how": "Open Settings, find Installed apps and Go back, then choose Go back on an app that has an older kept copy.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-67"
            },
            {
              "name": "Crash rescue",
              "what": "A short crash note keeps the version, time and last activity when the launcher, nvll Browser or another app stops. The next launcher start shows a nvll closed unexpectedly card with Continue and Dismiss. Continue reopens the apps that were open last time. nvll Browser also writes a page crash note and offers its own restore bar for tabs.",
              "how": "Start nvll Launcher after a stop, then choose Continue or Dismiss on the card. In nvll Browser, choose Restore session on the bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-68"
            }
          ]
        },
        {
          "name": "Profiles, offline shelf and data meter",
          "anchor": "group-profiles-offline-shelf-and-data-meter",
          "items": [
            {
              "name": "Local profiles",
              "what": "nvll keeps two or more local profiles on one PC, for example Sushi and Guest. Each profile has its own folder with its own settings, theme, apps list, tabs and saved workspaces, notes, tasks, sites, clipboard history, history, bookmarks and vault. The first existing data becomes the Default profile on upgrade without loss.",
              "how": "Settings → Profiles → type a name in New profile name → Add profile.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-69"
            },
            {
              "name": "Switch profile",
              "what": "The launcher reloads the chosen profile in one click, without a Windows account. The avatar button in the title bar opens a small profile list. The tray menu also lists the profiles. Profiles have no passwords and are not security against someone on the same Windows account.",
              "how": "Click the profile avatar button and choose a profile, or right-click the tray icon and choose a profile.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-70"
            },
            {
              "name": "Profile folders",
              "what": "Profiles sit in separate folders under the nvll data folder. The registry is %LOCALAPPDATA%\\nvll\\profiles.json. Profile data is in %LOCALAPPDATA%\\nvll\\profiles\\<profile-id>\\data, with apps, browser, sites, notes, tasks and the other app data for that profile.",
              "how": "Open %LOCALAPPDATA%\\nvll\\profiles in File Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-71"
            },
            {
              "name": "Keep a page or saved site offline",
              "what": "Mark a browser page or a site in nvll Sites as Keep offline. nvll saves the title, text and links locally under the browser offline folder. Distant images, scripts and logins are not saved.",
              "how": "nvll Browser reading list button → Keep this page offline, or nvll Sites tile → Keep offline.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-72"
            },
            {
              "name": "Offline copy badge and online pages",
              "what": "With no network, a kept page opens in nvll Browser with a small Offline copy badge. A saved site from nvll Sites opens in nvll Browser in a clean frame with the Offline copy badge. It also opens the offline copy if the live page fails to connect. When online, the page opens live.",
              "how": "Open the kept page in nvll Browser, or click a saved site tile in nvll Sites, with no network and then with a network.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-73"
            },
            {
              "name": "Offline shelf list",
              "what": "Settings lists each offline item with its title, address, size and a Remove button. Remove deletes the saved copy and its folder.",
              "how": "Settings → Offline shelf → Remove on an item.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-74"
            },
            {
              "name": "Data and storage meter",
              "what": "Settings shows how much disk each app data folder uses and how much each saved site uses for cache, site data and any offline copy. It shows a simple total, a small bar for each row and a Clear button for each app folder and saved site. Clear asks to confirm and names the exact folder or site before anything is removed.",
              "how": "Settings → Data and storage → read the rows, then choose Clear on a row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-75"
            },
            {
              "name": "Clear app or site data",
              "what": "Clear app data deletes only the contents of the named app data folder. Clear site data deletes cookies, local site data and any offline copy for that one saved site. Other folders and sites stay.",
              "how": "Settings → Data and storage → Clear → read the confirm → Clear now or Cancel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-launcher-76"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-18",
          "version": "0.8.0",
          "title": "Home and Apps tabs, one app list, and nvll Browser as a download.",
          "summary": "nvll Launcher is a shell with two tabs: Home with the clock, date, greeting, widgets and Continue where you left off, and Apps with one list of all 19 shelf apps. nvll Browser is a normal downloadable app again with its full feature set and its own version, and nvll Sites opens saved sites in nvll Browser in a clean frame. The separate shelf groups are gone.",
          "points": [
            "Two tabs only: Home and Apps",
            "One Apps list with all 19 shelf apps, including nvll Browser",
            "nvll Browser is a downloadable shelf app again (v1.5.0)",
            "nvll Sites 1.2.0 opens saved sites in nvll Browser in a clean frame",
            "No separate shelf groups or computer-only headings",
            "Android app keeps its own tabs: Home, Browser and Apps"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.7.0",
          "title": "Full look refresh across the launcher, browser and Sites.",
          "summary": "A cleaner look with near-black and grey surfaces, one type scale, softer corners, clearer buttons and hover states, tidy empty states and more even spacing. Home, Apps, nvll Browser, Settings, Sites, clipboard history, profiles, backups and the tray menu all use the same refreshed controls. Dark, Light, ink and High contrast themes stay readable, and purple marks focus, selection and the cursor only.",
          "points": [
            "Refreshed near-black and grey palette for Dark, Light and ink themes",
            "One type scale, softer corners and even spacing on Home and Apps",
            "Clearer buttons, hover states, focus rings and checkboxes",
            "Refreshed Settings panel, clipboard history, profiles and tray menu",
            "Matching browser pages, new tab and nvll Sites look",
            "Settings panel fits the default window again"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.6.0",
          "title": "Data meter, offline shelf and local profiles.",
          "summary": "Settings gains Data and storage with a bar and Clear button for each app folder and saved site, an Offline shelf list with size and Remove, and local profiles with one-click switching. A kept page or saved site opens in nvll Browser with an Offline copy badge when there is no network.",
          "points": [
            "Data and storage meter with total, bars and confirmed Clear for apps and saved sites",
            "Keep offline for nvll Browser pages and nvll Sites tiles",
            "Offline copy badge and live open when online",
            "Offline shelf list with size and Remove",
            "Local profiles with one-click switch from the avatar button and tray menu",
            "Existing data becomes the Default profile on upgrade"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.5.0",
          "title": "Clipboard history, backups, Go back and crash rescue.",
          "summary": "The launcher gains a local clipboard history panel, dated backups with restore, Go back rollback that keeps the last two versions, and crash rescue for the launcher, nvll Browser and apps.",
          "points": [
            "Clipboard history with pin, search, copy again and clear all",
            "Backups in Settings with daily automatic backup, keep 7 and confirmed restore",
            "Go back keeps the last two app versions and app data",
            "Crash notes with version, time and last activity",
            "nvll closed unexpectedly card with Continue and Dismiss",
            "Full nvll Browser feature set carried into nvll Browser 1.5.0"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.4.0",
          "title": "Browser merged into the launcher (corrected in 0.8.0).",
          "summary": "For a short time nvll Browser ran inside nvll Launcher and the shelf used two groups. Version 0.8.0 corrects this: nvll Browser is a separate downloadable app again and Apps is one list.",
          "points": [
            "Temporary merge of nvll Browser into nvll Launcher",
            "Temporary two-group shelf",
            "nvll Sites app and clean site frame",
            "Corrected in 0.8.0"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.0",
          "title": "Home view, Continue where you left off and shared icons.",
          "summary": "nvll Launcher opens on a starter Home page with a clock, greeting and live cards for now playing, tasks and downloads. It offers to reopen last session's apps and nvll Browser tabs, remembers each window's size and monitor, and uses the shared monochrome icon for every app.",
          "points": [
            "Home starter page and live widgets",
            "Continue where you left off",
            "18 shared monochrome icons",
            "Themes and accent hue in nvll Settings",
            "Window size, position and monitor memory"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.2.9",
          "title": "Shared look, plugin events and crash notes.",
          "summary": "The launcher follows the shared theme and accent, High contrast and theme.txt, keeps its files in a portable folder, writes local events for plugin hooks and saves a short crash note. It also starts chosen apps with the launcher and lets them sleep after idle minutes.",
          "points": [
            "Shared theme and accent",
            "High contrast and theme.txt",
            "Portable folder",
            "Plugin events and crash notes",
            "Autostart and sleep rules"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.2.8",
          "title": "Shared shelf look and portable folder.",
          "summary": "The launcher reads the shared settings shelf.json for theme and accent, and keeps its data, apps and packs inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Portable folder",
            "Offline shelf"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.2.7",
          "title": "A steady tray icon.",
          "summary": "The tray icon shows again. The shelf check is faster, and each update downloads once.",
          "points": [
            "Tray icon fix",
            "Faster shelf check"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.2.1",
          "title": "Update buttons.",
          "summary": "Apps and the launcher now have Update buttons on the shelf.",
          "points": [
            "App updates",
            "Launcher updates"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.2.0",
          "title": "The first shelf.",
          "summary": "A small launcher installs nvll apps on request. It starts empty and you pick the apps you want.",
          "points": [
            "Empty install",
            "Pick your apps"
          ]
        }
      ],
      "notIncluded": []
    },
    {
      "id": "browser",
      "name": "nvll Browser",
      "shortDescription": "A quiet, private Windows browser with a refreshed near-black and grey look. Tabs, workspaces, split view, a notes panel, downloads, vault, gestures, shortcuts, quiet mode, history, bookmarks, private windows, session restore, built-in pages and a clean site frame for nvll Sites.",
      "version": "1.5.0",
      "size": "70.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "browser.html",
      "guide": {
        "firstStart": [
          "Install nvll Browser from the nvll Launcher shelf by choosing Get on its tile, or unpack the release ZIP and open nvll-browser.exe.",
          "The start page opens with a search box, shortcut tiles and your recent pages.",
          "Type an address or search words in the address bar and press Enter.",
          "The three-dot menu holds the main tools. Press Ctrl+, to open Settings.",
          "nvll Browser keeps its data in your local app data folder, normally %LOCALAPPDATA%\\nvll, in the browser folder of the current profile."
        ],
        "basicJob": {
          "title": "Open a site, bookmark it and find it again",
          "steps": [
            "Type the site address in the address bar and press Enter.",
            "Click the star in the toolbar, or press Ctrl+D, to save the page as a bookmark.",
            "Click the bookmark in the bookmarks bar to open it again. If the bar is hidden, turn on Show the bookmarks bar in Settings.",
            "Press Ctrl+Shift+B to open the bookmarks panel and search your bookmarks.",
            "Type part of the site name in the address bar to see the bookmark in the suggestions.",
            "Press Ctrl+Shift+T to reopen a tab you closed by mistake."
          ]
        },
        "tasks": [
          {
            "title": "Keep a page for offline reading",
            "steps": [
              "Open the page you want to keep.",
              "Click the reading list icon in the toolbar.",
              "Choose Save this page for offline reading.",
              "Wait for the message that the page and its images are saved.",
              "Open the same menu, choose Reading list, then choose Open on the saved page."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Pause ad blocking for one site",
            "steps": [
              "Open the site.",
              "Click the shield in the toolbar.",
              "Clear the tick on Block ads and trackers on this site. The page reloads.",
              "Use the same box to turn blocking on again for that site."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Save and fill a password",
            "steps": [
              "Open Settings with Ctrl+, then choose Security and click Open vault.",
              "Create a master password of 8 to 256 characters. nvll turns it into a key and encrypts vault.dat with AES-GCM. nvll cannot recover a lost master password.",
              "Choose Add login and save a site login, or sign in to a site while the vault is unlocked and choose Save login when nvll asks.",
              "Open the site again. When the login form shows the nvll Fill button, click it and choose Fill login.",
              "Click Lock in the vault when you finish, or let the vault lock after the idle time set in Settings → Security."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Take a screenshot",
            "steps": [
              "Open the page.",
              "Click the camera icon in the toolbar.",
              "Choose Full page, Visible part or Select region….",
              "For a region, drag a box on the page.",
              "In the preview window, choose Copy or Save to Downloads."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Change the theme or dark tone",
            "steps": [
              "Open Settings with Ctrl+, and choose Appearance.",
              "Choose Dark, Light or System under Theme.",
              "Choose Graphite or Ink under Dark tone. Ink uses true black for OLED screens."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Put idle tabs to sleep",
            "steps": [
              "Open Settings → Performance.",
              "Keep Sleep inactive tabs on, then set Sleep a tab after from 1 to 240 minutes. The default is 10 minutes.",
              "Add site names to Never sleep these sites if those sites must stay awake.",
              "Click Sleep background tabs to sleep them now, or click the memory badge and choose Sleep on one tab."
            ],
            "anchor": "task-6"
          },
          {
            "title": "Use the command bar",
            "steps": [
              "Press Ctrl+K anywhere in nvll Browser. The command bar opens over the window with the cursor in its search box.",
              "Type part of a tab title, bookmark title or address, setting name, page title or nvll:// address. Use Up and Down to move through the results.",
              "Press Enter to run the selected result. A tab result switches to that tab, a bookmark or page loads in a new tab, and a setting opens its section in Settings.",
              "Type an address or search words that are not in the list and press Enter on Open to navigate or search with the default engine.",
              "Press Esc or Ctrl+K to close the command bar without running anything. It works with the keyboard only."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Save a workspace, split the view and keep a note beside the page",
            "steps": [
              "Open the tabs you want to keep, then open the tab menu and choose Save the current tabs as a workspace. Name it and choose Save.",
              "Open the workspace from the same menu to bring those tabs back in one click. Manage workspaces opens the saved list.",
              "Choose Split view in the tab menu to show two pages side by side. Use the split view controls to switch pages or close the split.",
              "Open the notes panel from the notes button to keep a note beside the page, then save the note or export your notes.",
              "Change your shortcuts and mouse gestures in Settings → Shortcuts & gestures. Turn on Quiet mode from the toolbar or with its shortcut to hide the browser bars."
            ],
            "anchor": "task-8"
          },
          {
            "title": "Open a saved site from nvll Sites in a clean frame",
            "steps": [
              "Open nvll Sites and click a saved site tile.",
              "nvll Browser opens the site in a clean frame with no browser bars. A small bar at the top shows the site name.",
              "Choose Back to Sites in the bar to return to nvll Sites. With no network, an Offline copy badge shows when the kept copy is used."
            ],
            "anchor": "task-9"
          }
        ]
      },
      "groups": [
        {
          "name": "Tabs and windows",
          "anchor": "group-tabs-and-windows",
          "items": [
            {
              "name": "Open a new tab",
              "what": "Opens a new tab at the New tab address from Settings → Homepage. The default is the nvll start page.",
              "how": "Press Ctrl+T, click + at the end of the tab strip, or choose Menu → New tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-1"
            },
            {
              "name": "Open a new window",
              "what": "Opens a second browser window. All nvll windows share one history, bookmark list and settings file.",
              "how": "Press Ctrl+N or choose Menu → New window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-2"
            },
            {
              "name": "Open a new private window",
              "what": "Opens a window with a PRIVATE mark where every tab is private. Private tabs use a temporary profile, keep no history and are not saved in the session.",
              "how": "Press Ctrl+Shift+N or choose Menu → Privacy → New private window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-3"
            },
            {
              "name": "Switch tabs",
              "what": "Shows another open tab.",
              "how": "Click the tab. Press Ctrl+1 to Ctrl+8 for the first eight tabs, Ctrl+9 for the last tab, Ctrl+Tab or Ctrl+Shift+Tab for the next or previous tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-4"
            },
            {
              "name": "Reorder tabs",
              "what": "Moves a tab to a new place in the tab strip or vertical tab column. The order is saved with the session.",
              "how": "Drag a tab left or right, or up and down in the vertical tab column.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-5"
            },
            {
              "name": "Scroll the tab strip",
              "what": "Moves the top tab strip left or right when many tabs are open.",
              "how": "Turn the mouse wheel over the tab strip.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-6"
            },
            {
              "name": "Close a tab",
              "what": "Closes the tab. If the only tab is the nvll start page, nvll keeps it open.",
              "how": "Press Ctrl+W, click X on the tab, or middle-click the tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-7"
            },
            {
              "name": "Close other tabs",
              "what": "Closes every tab in the window except the one you right-clicked.",
              "how": "Right-click a tab → Close other tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-8"
            },
            {
              "name": "Close tabs to the right",
              "what": "Closes every tab after the one you right-clicked.",
              "how": "Right-click a tab → Close tabs to the right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-9"
            },
            {
              "name": "Reopen a closed tab",
              "what": "Reopens the most recently closed normal tab at its old place. nvll remembers up to 20 closed normal tabs for the session. Private tabs are not kept.",
              "how": "Press Ctrl+Shift+T, right-click a tab → Undo closed tab, or choose Menu → Tools → Reopen closed tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-10"
            },
            {
              "name": "Duplicate tab",
              "what": "Opens the same address in a new tab. A private tab duplicates as a private tab.",
              "how": "Right-click a tab → Duplicate tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-11"
            },
            {
              "name": "Put a tab to sleep",
              "what": "Unloads a background tab and keeps its address, title and scroll position. nvll cannot sleep the tab you are viewing; it switches to another tab first, or asks you to open one more tab.",
              "how": "Right-click a tab → Sleep now.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-12"
            },
            {
              "name": "Wake a sleeping tab",
              "what": "Resumes the tab or loads the page again and restores its scroll position. A moon mark shows a sleeping tab.",
              "how": "Click the tab, or choose Wake tab on the tab cover.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-13"
            },
            {
              "name": "Search open tabs",
              "what": "Opens a small window that lists every open tab. Type to filter by title, address or site. Use Up and Down then Enter or a click to open a tab. Esc or a click outside closes the window.",
              "how": "Press Ctrl+Shift+A, click the magnifier beside +, or choose Menu → Tools → Search open tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-14"
            },
            {
              "name": "Vertical tabs",
              "what": "Moves the tab list to a column on the left. The column shows a tab count, a new tab button, sleep marks, close buttons and drag reordering. Quiet mode hides it.",
              "how": "Settings → Appearance → Vertical tabs.",
              "setting": "Vertical tabs",
              "status": "",
              "note": "",
              "anchor": "fn-browser-15"
            },
            {
              "name": "Save the current tabs as a workspace",
              "what": "Saves the current normal tabs as a named set. Private tabs are not saved. nvll prompts for a name and replaces a workspace with the same name.",
              "how": "Click the workspace icon left of the tab search button → Save current tabs…",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-16"
            },
            {
              "name": "Open a saved workspace",
              "what": "Opens the tabs from a saved workspace in new tabs. The current tabs stay open.",
              "how": "Click the workspace icon → choose the workspace name.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-17"
            },
            {
              "name": "Manage workspaces",
              "what": "Renames or deletes saved workspaces. Deleting a workspace leaves its open tabs alone.",
              "how": "Click the workspace icon → Manage workspaces → choose a workspace → Rename… or Delete.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-18"
            },
            {
              "name": "Pinned apps dock",
              "what": "A narrow column of pinned sites and nvll pages. Click a pin to open it in a new tab, right-click a pin for Open in a new tab or Remove from dock, or drag pins to reorder. Up to 30 pins. Pinned sites never sleep automatically. Quiet mode hides the dock.",
              "how": "Menu → Panels and layout → Pinned apps or Pin this page to dock. In the dock, the + button opens Pin this page, Pin an address… and Hide the dock.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-19"
            },
            {
              "name": "Split view",
              "what": "Shows two tabs side by side in one window. Drag the line between them to change the widths. With one tab open, nvll opens the New tab address in the right side.",
              "how": "Press Ctrl+Shift+S, click the split icon in the toolbar, or choose Menu → Panels and layout → Split view.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-20"
            },
            {
              "name": "Split view controls",
              "what": "Swap sides moves the two pages to the other side. Single view closes the split and keeps the active page. Closing a split tab, or switching to a tab outside the split, also leaves split view.",
              "how": "Split bar → Swap sides or Single view.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-21"
            },
            {
              "name": "Restore the session after a crash",
              "what": "If nvll did not close normally, a bar at the top offers the last tabs. Restore session reloads them; Not now dismisses the offer.",
              "how": "Restore bar → Restore session or Not now.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-22"
            },
            {
              "name": "Reopen the last session",
              "what": "Opens the tabs from the last saved session again. This also works after a clean exit. If there is no saved session, nvll shows a message.",
              "how": "Menu → Tools → Reopen last session.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-23"
            },
            {
              "name": "Move, maximize and close the window",
              "what": "The window has its own title band and window buttons.",
              "how": "Drag the title band to move the window. Double-click the title band to maximize or restore. Use the buttons at the top right to minimize, maximize and close. Alt+F4 closes the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-24"
            },
            {
              "name": "Focus timer",
              "what": "A small timer in the toolbar. While it runs, the toolbar shows the time left. When it ends, nvll shows a Focus session complete message. Each full minute is added to today's total, which resets each day.",
              "how": "Click the clock icon in the toolbar. Choose 15, 25 or 45, or type 1 to 180 minutes, then Start. Pause/Resume and Reset control the timer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-25"
            },
            {
              "name": "Focus timer options",
              "what": "Play a sound when time ends plays a Windows sound at the end. Block these sites while the timer runs shows a This site is paused for focus page for the listed sites while the timer runs and is not paused. One site per line; subdomains are included; up to 20 sites.",
              "how": "Focus timer popup → option boxes and site list.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-26"
            }
          ]
        },
        {
          "name": "Saved sites and clean frame",
          "anchor": "group-saved-sites-and-clean-frame",
          "items": [
            {
              "name": "Open a saved site from nvll Sites",
              "what": "A saved site tile in nvll Sites opens the site in nvll Browser in a clean frame with no browser bars. A small bar at the top shows the site name and a Back to Sites button, plus an Offline copy badge when the kept copy is used. nvll Browser opens as its own window.",
              "how": "In nvll Sites, click a site tile. In nvll Browser, choose Back to Sites in the top bar to return to nvll Sites.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-27"
            },
            {
              "name": "Offline saved sites",
              "what": "With no network, a tile with a kept copy opens in nvll Browser in the clean frame with an Offline copy badge. The kept copy also opens if the live page fails to connect. When online, the site opens live. Choose Keep offline in nvll Sites to save the title, text and links locally.",
              "how": "Choose Keep offline on a site tile in nvll Sites, then click the tile with no network.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-28"
            }
          ]
        },
        {
          "name": "Navigation and address bar",
          "anchor": "group-navigation-and-address-bar",
          "items": [
            {
              "name": "Open an address or search",
              "what": "An address opens the site. A plain domain gets https://, except localhost and loopback addresses. Other text becomes a search with the default search engine. mailto: and tel: links open in their Windows app. Other schemes such as javascript: are treated as a search.",
              "how": "Type in the address bar and press Enter.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-29"
            },
            {
              "name": "Back and Forward",
              "what": "Go to the previous or next page in this tab.",
              "how": "Press Alt+Left or Alt+Right, or click the arrow buttons in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-30"
            },
            {
              "name": "Reload",
              "what": "Loads the current page again.",
              "how": "Press F5, click the reload button in the toolbar, or use Settings → Shortcuts & gestures to change the key.",
              "setting": "",
              "status": "",
              "note": "The toolbar tooltip and the tab menu show Ctrl+R, but Ctrl+R is not bound. The Reload action is F5 by default.",
              "anchor": "fn-browser-31"
            },
            {
              "name": "Stop loading",
              "what": "Stops the current page load.",
              "how": "Press Esc, or click the stop button in the toolbar while a page loads.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-32"
            },
            {
              "name": "Start page (Home)",
              "what": "Opens the built-in start page (nvll://newtab) in the current tab. If the start page is already open, nvll reloads it. This is always the built-in page, even when New tab address is set to another site.",
              "how": "Press Alt+Home or click the Home button in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-33"
            },
            {
              "name": "Address suggestions",
              "what": "While you type, the address bar lists matching bookmarks and history entries and a Search for row. With an empty address bar it shows recent bookmarks and history. Use Up and Down then Enter, or Esc to close the list.",
              "how": "Type in the address bar, or press Ctrl+L to focus it.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-34"
            },
            {
              "name": "Connection status icon",
              "what": "The icon at the left of the address bar shows connection information in its tooltip: a lock for HTTPS, nvll internal page, Not secure for HTTP, or Local page for local files.",
              "how": "Point at the icon at the left of the address bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-35"
            },
            {
              "name": "Find in page",
              "what": "Finds text on the current page as you type and highlights all matches. The bar shows the match count, for example 3 / 12. Enter or the down button goes to the next match, Shift+Enter or the up button goes back. Esc or X closes the bar.",
              "how": "Press Ctrl+F or F3, or choose Menu → Find in page. F3 and Shift+F3 move between matches.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-36"
            },
            {
              "name": "Page zoom",
              "what": "Changes the page zoom in steps from 25% to 500%. A small badge shows the new percentage. Zoom applies to the active tab.",
              "how": "Press Ctrl+plus, Ctrl+minus or Ctrl+0, or choose Menu → Zoom → Zoom in, Zoom out or Actual size.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-37"
            },
            {
              "name": "Print",
              "what": "Opens the Windows print dialog for the active page.",
              "how": "Press Ctrl+P or choose Menu → Tools → Print.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-38"
            },
            {
              "name": "Quiet mode",
              "what": "Hides the title band, toolbar, bookmarks bar and side rails so only the page shows. A 6px strip at the top or any key press brings the bars back for 4 seconds. Esc or the shortcut leaves quiet mode. The session saves quiet mode per window.",
              "how": "Press Ctrl+Shift+Q or click the quiet mode icon in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-39"
            },
            {
              "name": "View source",
              "what": "Reads the page HTML and opens it as plain text in a new tab. Works on web pages, not on nvll pages or local files.",
              "how": "Right-click a tab → View source, or right-click the page background → View source.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-40"
            },
            {
              "name": "Copy link",
              "what": "Copies the page address to the clipboard.",
              "how": "Right-click a tab → Copy link, or right-click the page background → Copy link.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-41"
            },
            {
              "name": "nvll internal addresses",
              "what": "nvll has built-in pages: nvll://newtab, nvll://settings, nvll://bookmarks, nvll://history, nvll://downloads, nvll://passwords, nvll://performance and nvll://about. A Settings section can be opened directly with an anchor, for example nvll://settings#privacy. Unknown nvll:// text becomes a search.",
              "how": "Type the address in the address bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-42"
            },
            {
              "name": "Open a .onion address",
              "what": "A .onion address opens only when Onion mode is on and Tor is connected. When Onion mode is off, nvll blocks the address and shows an Onion mode is off page.",
              "how": "Type the .onion address. Turn on Onion mode in Settings → Onion mode first.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-43"
            }
          ]
        },
        {
          "name": "Bookmarks",
          "anchor": "group-bookmarks",
          "items": [
            {
              "name": "Bookmark this page",
              "what": "Adds the current web page to your bookmarks. The star fills in when the page is saved. Works on http and https pages only.",
              "how": "Click the star in the toolbar, or press Ctrl+D.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-44"
            },
            {
              "name": "Remove a bookmark",
              "what": "Removes the current page from your bookmarks.",
              "how": "Click the filled star again, right-click the tab → Remove bookmark, or right-click the page background → Remove bookmark.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-45"
            },
            {
              "name": "Bookmarks bar",
              "what": "Shows top-level bookmarks and folders under the toolbar when the setting is on and at least one bookmark exists. Click a bookmark to open it in the current tab. Click a folder for a menu of its items and nested folders. Manage opens the Bookmarks page.",
              "how": "Settings → Appearance → Show the bookmarks bar.",
              "setting": "Show the bookmarks bar",
              "status": "",
              "note": "",
              "anchor": "fn-browser-46"
            },
            {
              "name": "Bookmarks panel",
              "what": "A side panel with search, folder breadcrumbs, Edit and Delete buttons on each row, Add page, New folder and Manage all. Click a folder to open it, or a bookmark to open it in the current tab. Drag a bookmark onto a folder to move it, onto the All crumb to move it to the top level, or onto another bookmark to reorder. Opening this panel closes the reading list or custom CSS panel.",
              "how": "Press Ctrl+Shift+B or choose Menu → Bookmarks → Bookmarks panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-47"
            },
            {
              "name": "Add page from the bookmarks panel",
              "what": "Opens the bookmark editor with the current page title and address. Choose a title, address and folder, then save. A message appears if no web page is open.",
              "how": "Bookmarks panel → Add page.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-48"
            },
            {
              "name": "New folder in the bookmarks panel",
              "what": "Opens the folder dialog with a name and a parent folder.",
              "how": "Bookmarks panel → New folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-49"
            },
            {
              "name": "Edit a bookmark or folder",
              "what": "Changes the title and address of a bookmark, or renames a folder, and moves it to another folder.",
              "how": "Bookmarks panel → pencil button on the row, or Bookmarks page → Edit or Rename.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-50"
            },
            {
              "name": "Delete a bookmark or folder",
              "what": "Asks for confirmation, then removes the bookmark or folder. Deleting a folder removes everything inside it. This cannot be undone.",
              "how": "Bookmarks panel → trash button on the row, or Bookmarks page → Delete.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-51"
            },
            {
              "name": "Manage bookmarks page",
              "what": "Opens the full Bookmarks page. It shows bookmarks and folders with counts, and has forms to add bookmarks and folders, search, import and export.",
              "how": "Menu → Bookmarks → Manage bookmarks, click Manage on the bookmarks bar, or choose Manage all in the bookmarks panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-52"
            },
            {
              "name": "Add a bookmark on the Bookmarks page",
              "what": "Adds a bookmark from a form with Title, Address and Folder (Top level or a folder).",
              "how": "Bookmarks page → Add a bookmark → fill the form → Add bookmark.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-53"
            },
            {
              "name": "Create a folder on the Bookmarks page",
              "what": "Creates a new folder with a name and parent folder.",
              "how": "Bookmarks page → New folder → fill the form → Create folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-54"
            },
            {
              "name": "Search bookmarks",
              "what": "Filters the list by title or address as you type. A bookmark found in a folder shows its folder path.",
              "how": "Bookmarks page → Search bookmarks box, or Bookmarks panel → search box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-55"
            },
            {
              "name": "Open, edit and move bookmarks on the page",
              "what": "Each bookmark has Open, Edit, Top level (when inside a folder) and Delete buttons. Each folder has Add inside, Rename and Delete buttons. Drag a row onto a folder to move it, or onto another bookmark to reorder it.",
              "how": "Bookmarks page → row buttons or drag and drop.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-56"
            },
            {
              "name": "Import bookmarks from a file",
              "what": "Opens a file dialog for an HTML bookmarks file, nvll JSON or a Chrome or Edge Bookmarks file. nvll adds the bookmarks it finds and reports the count.",
              "how": "Bookmarks page → Import file, or Settings → Bookmarks → Import file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-57"
            },
            {
              "name": "Import Chrome or Edge data",
              "what": "Finds the newest Chrome or Edge profile on this PC and imports its bookmarks and history. nvll reads a copy of the locked history file, so Chrome or Edge can stay open. nvll reports the counts and any warning.",
              "how": "Bookmarks page → Import browser data, or Settings → Bookmarks → Import browser data.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-58"
            },
            {
              "name": "Export bookmarks",
              "what": "Saves all bookmarks and folders to an HTML file, or to a JSON file when you choose a .json file name.",
              "how": "Bookmarks page → Export, or Settings → Bookmarks → Export.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-59"
            }
          ]
        },
        {
          "name": "History",
          "anchor": "group-history",
          "items": [
            {
              "name": "History page",
              "what": "Lists visited pages grouped by day, with time, title, address and visit count. Click a row to open the page in the current tab. Search filters the list. Delete removes one entry. Clear history asks, then removes every visit.",
              "how": "Press Ctrl+H, choose Menu → History, or type nvll://history.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-60"
            },
            {
              "name": "History in Settings",
              "what": "Settings → History has search, Delete on each row, Clear history and Keep history for. Entries older than the number of days are removed on the next launch. The default is 90 days; the range is 1 to 3650.",
              "how": "Settings → History.",
              "setting": "Keep history for",
              "status": "",
              "note": "",
              "anchor": "fn-browser-61"
            },
            {
              "name": "What history keeps",
              "what": "nvll records normal tabs only. Private tabs are never recorded. History stays on this PC. Clearing history does not remove bookmarks, settings or downloads.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-62"
            }
          ]
        },
        {
          "name": "Downloads",
          "anchor": "group-downloads",
          "items": [
            {
              "name": "Download bar",
              "what": "A bar at the bottom of the window shows the latest download, its progress and Open, Show in folder, All and X buttons. Open works for a completed file. Show in folder selects the file in Explorer. All opens the Downloads page. X hides the bar for the rest of the session.",
              "how": "Appears when a download starts. Use the buttons on the bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-63"
            },
            {
              "name": "Downloads page",
              "what": "Lists downloads with state, size, speed and time left. Each row shows the actions that fit its state: Pause, Cancel, Resume, Retry, Remove, Open and Show in folder. The page also has Open folder, Change folder and Clear finished.",
              "how": "Press Ctrl+J, click the download icon in the toolbar, choose Menu → Downloads, or type nvll://downloads.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-64"
            },
            {
              "name": "Pause and resume a download",
              "what": "Pause stops the transfer and keeps the part of the file already saved. Resume continues it when the server supports ranges. Retry starts a failed, interrupted, cancelled or paused download again.",
              "how": "Downloads page → Pause or Resume or Retry.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-65"
            },
            {
              "name": "Cancel or remove a download",
              "what": "Cancel stops an active download. Remove cancels an active download and removes its record from the list; it does not delete a file already on disk.",
              "how": "Downloads page → Cancel or Remove.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-66"
            },
            {
              "name": "Clear finished downloads",
              "what": "Removes the entries that are no longer active from the Downloads list.",
              "how": "Downloads page → Clear finished.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-67"
            },
            {
              "name": "Download folder",
              "what": "Chooses the folder where files are saved and opens it in Explorer. The default is your Windows Downloads folder.",
              "how": "Settings → Downloads → Download folder → Change or Open, or Downloads page → Change folder or Open folder.",
              "setting": "Download folder",
              "status": "",
              "note": "",
              "anchor": "fn-browser-68"
            },
            {
              "name": "Ask where to save",
              "what": "Shows a save dialog for each normal download. Private tab downloads always show a save dialog.",
              "how": "Settings → Downloads → Ask where to save.",
              "setting": "Ask where to save",
              "status": "",
              "note": "",
              "anchor": "fn-browser-69"
            },
            {
              "name": "Private downloads",
              "what": "A download from a private tab always asks where to save and is not added to the Downloads list.",
              "how": "Start a download in a private tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-70"
            },
            {
              "name": "Recent downloads in Settings",
              "what": "Settings → Downloads lists up to four recent downloads with an Open button. Open opens a completed file or shows its folder.",
              "how": "Settings → Downloads → Recent downloads.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-71"
            },
            {
              "name": "Downloaded files are not run",
              "what": "nvll does not run downloaded files. The only executable nvll runs is a verified update installer, and only after you click Install.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-72"
            }
          ]
        },
        {
          "name": "Passwords and autofill",
          "anchor": "group-passwords-and-autofill",
          "items": [
            {
              "name": "Create the password vault",
              "what": "Sets one master password of 8 to 256 characters. nvll builds a key from the master password with PBKDF2-SHA256 and a random salt stored in the file, then encrypts the saved logins with AES-GCM in vault.dat in your data folder (%LOCALAPPDATA%\\nvll\\vault.dat by default). The file holds no master password or key. nvll cannot recover a lost master password. The vault does not depend on your Windows account. DPAPI is used only once, to read an older logins.dat file when you first create the vault; it does not protect vault.dat or its key.",
              "how": "Settings → Security → Open vault, then choose Create vault. Or type nvll://passwords.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-73"
            },
            {
              "name": "Unlock and lock the vault",
              "what": "Enter the master password to unlock the vault. nvll builds the key again from that password and the salt stored in vault.dat, then decrypts the file with AES-GCM. The key and logins stay in memory only while the vault is unlocked. Lock clears them at once. The vault also locks itself after the idle time set in Lock the vault after (1 to 120 minutes, default 5). A wrong master password does not unlock the vault, and nvll cannot recover it.",
              "how": "Password vault page → Unlock or Lock. Settings → Security → Lock the vault after.",
              "setting": "Lock the vault after",
              "status": "",
              "note": "",
              "anchor": "fn-browser-74"
            },
            {
              "name": "Add a login",
              "what": "Saves a site address, user name and password in the vault. Generate fills a new 20-character password. The site address must be an http or https address.",
              "how": "Password vault page → Add login → fill the form → Save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-75"
            },
            {
              "name": "Edit a login",
              "what": "Changes the site address, user name or password of a saved login.",
              "how": "Password vault page → Edit → change the fields → Save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-76"
            },
            {
              "name": "Remove a login",
              "what": "Asks for confirmation, then removes that saved login. Clear data in Settings → Privacy removes all saved logins.",
              "how": "Password vault page → Remove.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-77"
            },
            {
              "name": "Search logins",
              "what": "Filters the vault list by site address or user name.",
              "how": "Password vault page → Search sites and user names box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-78"
            },
            {
              "name": "Fill a login from the vault",
              "what": "Fills the user name and password into the most recent normal web page tab. Filling works only when that page has the same scheme, host and port as the saved login. If the last web page is another site, nvll shows a message instead.",
              "how": "Password vault page → Fill.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-79"
            },
            {
              "name": "Copy a password",
              "what": "Copies the saved password to the clipboard. nvll clears the clipboard after 20 seconds if it still holds that password.",
              "how": "Password vault page → Copy.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-80"
            },
            {
              "name": "Fill a login on a web page",
              "what": "When the vault is unlocked and a normal tab shows a login form, nvll adds a small Fill button to the form. Click it and confirm Fill saved login? The page gets the login for its exact origin only. Private tabs never fill a login.",
              "how": "Login form on a web page → Fill → Fill login.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-81"
            },
            {
              "name": "Save a login from a web page",
              "what": "After you submit a login form in a normal tab while the vault is unlocked, nvll can ask Save this login? Choose Save login to store it. A locked vault and private tabs do not offer this.",
              "how": "Sign in on a web page → Save this login? → Save login.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-82"
            },
            {
              "name": "Password status in Settings",
              "what": "Settings → Security shows the saved login count when the vault is unlocked, or Locked or Not set up when it is locked.",
              "how": "Settings → Security → Password vault.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-83"
            }
          ]
        },
        {
          "name": "Content blocking and privacy",
          "anchor": "group-content-blocking-and-privacy",
          "items": [
            {
              "name": "Content blocking",
              "what": "Blocks ad and tracker requests with EasyList, EasyPrivacy, AdGuard DNS and the built-in tracker list, and hides matching page elements. On by default. Top-level page loads are not blocked by the lists.",
              "how": "Settings → Privacy → Content blocking.",
              "setting": "Content blocking",
              "status": "",
              "note": "",
              "anchor": "fn-browser-84"
            },
            {
              "name": "Shield button",
              "what": "Shows the number of requests blocked on the current page, up to 99+. The count resets on each new page. The menu shows the site name, the page count, the per-site blocking box, the rule and cosmetic rule counts, and a link to manage filter lists.",
              "how": "Click the shield icon in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-85"
            },
            {
              "name": "Pause or resume blocking for one site",
              "what": "One switch per site, saved by host. When off, all blocking stops for that site only, including the built-in tracker list and third-party scripts and trackers requested by its pages, and the page reloads. Other sites keep blocking. The menu label changes between Pause ad blocking on this site and Resume ad blocking on this site.",
              "how": "Shield menu → Block ads and trackers on this site, or Menu → Privacy → Pause ad blocking on this site.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-86"
            },
            {
              "name": "Update filter lists",
              "what": "Settings → Privacy shows the current rule count and date. Update now downloads EasyList, EasyPrivacy and AdGuard DNS over HTTPS and reports the result.",
              "how": "Settings → Privacy → Filter lists → Update now.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-87"
            },
            {
              "name": "Blocked this session",
              "what": "Shows how many requests have been stopped in this session by the filter lists and built-in tracker list.",
              "how": "Settings → Privacy → Blocked this session.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-88"
            },
            {
              "name": "Send Do Not Track",
              "what": "Adds DNT: 1 and Sec-GPC: 1 headers to web requests. Sites may ignore them. On by default.",
              "how": "Settings → Privacy → Send Do Not Track.",
              "setting": "Send Do Not Track",
              "status": "",
              "note": "",
              "anchor": "fn-browser-89"
            },
            {
              "name": "Fingerprint protection",
              "what": "Makes canvas, WebGL, audio, font and other reads return the same values on every site. The screen reports 1920×1080 and the time zone reports UTC. It does not hide your IP address, WebRTC, cookies or user agent. Off by default. Changes apply to open tabs at once.",
              "how": "Settings → Privacy → Fingerprint protection.",
              "setting": "Fingerprint protection",
              "status": "",
              "note": "",
              "anchor": "fn-browser-90"
            },
            {
              "name": "Clear cookies on exit",
              "what": "Removes cookies, site storage and cache when the last normal window closes. History stays. Off by default.",
              "how": "Settings → Privacy → Clear cookies on exit.",
              "setting": "Clear cookies on exit",
              "status": "",
              "note": "",
              "anchor": "fn-browser-91"
            },
            {
              "name": "Cookies and site data button",
              "what": "Opens a menu for the current site with the cookie count, Clear cookies for this site, Clear this site when nvll closes, the number of sites cleared on close, and Manage all sites in Settings. It is disabled on nvll pages and local files.",
              "how": "Click the cookie icon in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-92"
            },
            {
              "name": "Clear cookies for this site",
              "what": "Deletes the cookies and site data for the current site and reports how many cookies were cleared.",
              "how": "Cookie icon → Clear cookies for this site.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-93"
            },
            {
              "name": "Clear-on-close sites",
              "what": "Sites on this list lose their cookies and site data when nvll closes. Add a site from the cookie button. Settings → Privacy → Clear on close lists the sites and has Remove on each row. The list stays, so the next visit is cleared too.",
              "how": "Cookie icon → Clear this site when nvll closes, or Settings → Privacy → Clear on close.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-94"
            },
            {
              "name": "Clear browsing data",
              "what": "Asks for confirmation, then removes cookies, site storage, disk cache and saved logins. History, bookmarks, downloads and notes stay.",
              "how": "Settings → Privacy → Stored data → Clear data.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-95"
            },
            {
              "name": "Block popups",
              "what": "Stops windows that open without a click. Links you click that ask for a new window open in a new tab. A captcha on Cloudflare Turnstile, reCAPTCHA or hCaptcha can still open its check window. On by default.",
              "how": "Settings → Security → Block popups.",
              "setting": "Block popups",
              "status": "",
              "note": "",
              "anchor": "fn-browser-96"
            },
            {
              "name": "HTTPS and certificate errors",
              "what": "nvll blocks pages with an invalid or expired certificate and never offers to bypass the warning. Settings → Security shows HTTPS and certificates as Enforced.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-97"
            },
            {
              "name": "Website permissions",
              "what": "A site that asks for the camera, microphone, location, notifications, clipboard or motion and light sensors shows a dialog with Block, Allow once and Allow. Allow saves a rule for that site and permission. Allow once does not save a rule.",
              "how": "Answer the site permission dialog.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-98"
            },
            {
              "name": "Manage website permissions",
              "what": "Settings → Security → Website permissions lists each saved rule as Allowed or Blocked. Remove deletes one rule. Clear all asks, then removes every rule, so sites ask again.",
              "how": "Settings → Security → Website permissions.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-99"
            },
            {
              "name": "Onion mode",
              "what": "Sends page traffic through up to three SOCKS5 hops and then a Tor proxy that you run. It is experimental. Turn it on, set the Tor address, then restart nvll. While it is on, QUIC and WebRTC direct UDP are off. If Tor or a hop fails, pages do not load: nvll fails closed. The toolbar shows an ONION mark. nvll does not include Tor and cannot supply VPN accounts.",
              "how": "Settings → Onion mode → Turn on Onion mode, then Restart nvll.",
              "setting": "Turn on Onion mode",
              "status": "",
              "note": "",
              "anchor": "fn-browser-100"
            },
            {
              "name": "Tor proxy address and check",
              "what": "Sets the SOCKS5 address of your Tor, default 127.0.0.1:9050. Check connection tests Tor and the enabled hops without changing the live chain. Status shows whether Tor answers, the active endpoint and any hop that did not answer. A new address applies after a restart.",
              "how": "Settings → Onion mode → Tor proxy → Check connection.",
              "setting": "Tor proxy",
              "status": "",
              "note": "",
              "anchor": "fn-browser-101"
            },
            {
              "name": "Onion VPN hops",
              "what": "Up to three optional SOCKS5 proxies before Tor. nvll connects hop 1, then hop 2, then hop 3, then Tor. Each hop has an enable switch, host, port, username and password. Change of hops needs a restart. Sign-in details stay in your local settings file.",
              "how": "Settings → Onion mode → VPN hops.",
              "setting": "VPN hops",
              "status": "",
              "note": "",
              "anchor": "fn-browser-102"
            },
            {
              "name": "Onion restart bar",
              "what": "When Onion mode settings change, a bar at the top says a restart is needed. Restart nvll restarts the browser to apply the change. Onion settings opens Settings → Onion mode.",
              "how": "Restart bar → Restart nvll or Onion settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-103"
            }
          ]
        },
        {
          "name": "Reading, notes and saving",
          "anchor": "group-reading-notes-and-saving",
          "items": [
            {
              "name": "Save a page for offline reading",
              "what": "Extracts the article text and downloads up to 30 images (up to 8 MB each) into your data folder. The saved page opens with no network. Saving an address that is already saved points to the saved copy. Works on web pages, not on nvll pages.",
              "how": "Click the reading list icon → Save this page for offline reading, or choose Menu → Save and read later → Save page for offline reading.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-104"
            },
            {
              "name": "Reading list panel",
              "what": "Lists saved pages newest first with site, save time and an unread dot. Click a row or Open to open the local copy in a new tab and mark it read. The Mark as read or unread button and menu item toggles the mark. Delete saved page asks and removes the local article and images. A count badge shows the total.",
              "how": "Click the reading list icon → Reading list, or choose Menu → Save and read later → Reading list.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-105"
            },
            {
              "name": "Save the whole page",
              "what": "Saves a web page to a file. Choose Single file (.mhtml) or Web page, complete (.html plus a resource folder), then choose the file name. Works on web pages, not on nvll pages or an asleep tab.",
              "how": "Menu → Save and read later → Save page, or right-click a tab or page background → Save page…",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-106"
            },
            {
              "name": "Saved page bar",
              "what": "Shows the saved file name and Open, Show in folder and Hide. Open opens the saved file in its Windows app. Show in folder selects the file in Explorer. A saved page bar hides itself after 10 seconds.",
              "how": "Save a page, then use the bar under the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-107"
            },
            {
              "name": "Read aloud",
              "what": "Reads the page with the installed Windows voices and highlights the current sentence. nvll picks an installed voice for the page language when one is available. Clicking Read aloud again for the same tab pauses or resumes. Changing tabs or closing the window stops it. A page with no readable text shows a message.",
              "how": "Click the speaker icon in the toolbar, or choose Menu → Save and read later → Read aloud.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-108"
            },
            {
              "name": "Read aloud controls",
              "what": "Pause and Resume control the voice. Stop ends reading and removes the highlight. The speed button offers 0.75×, 1×, 1.25×, 1.5× and 2×. The bar shows Reading X of Y and a progress bar.",
              "how": "Read aloud bar → Pause/Resume, speed button or Stop.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-109"
            },
            {
              "name": "Notes panel",
              "what": "A side panel that keeps highlighted text and notes on pages. It shows a count, a search box, an All pages / This page switch, note cards with page title, date, highlight and note, and Close.",
              "how": "Click the Notes icon in the toolbar, press Ctrl+Shift+L, or choose Menu → Panels and layout → Notes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-110"
            },
            {
              "name": "Highlight selection and add a note",
              "what": "Reads the selected text on the page, asks for an optional note, saves the highlight with page title and address, and marks matching text on the page. If nothing is selected, nvll asks you to select words first.",
              "how": "Select text on a page → Notes panel → Highlight selection.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-111"
            },
            {
              "name": "Edit or delete a note",
              "what": "Double-click a note card, or right-click it → Edit note, to change the note text. Right-click → Delete note removes the note.",
              "how": "Notes panel → double-click a card or right-click a card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-112"
            },
            {
              "name": "Export notes",
              "what": "Export page saves the notes for the current page as a Markdown file. Export all saves every note as a Markdown file. The file has page titles, URLs, dates, quoted highlights and note text.",
              "how": "Notes panel → Export page or Export all.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-113"
            },
            {
              "name": "Take a screenshot",
              "what": "Captures the full page, the visible part or a region you drag on the page. A preview window opens with Copy, Save to Downloads and Close. The PNG goes to your download folder with the page title, date and capture kind in the name. Esc closes the preview.",
              "how": "Click the camera icon in the toolbar → Full page, Visible part or Select region….",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-114"
            },
            {
              "name": "Custom CSS for this site",
              "what": "Saves local CSS for the current site host and its subdomains. The panel shows the host, Use current site, the list of saved rules, a CSS box, Apply this CSS on this site, Apply CSS, Delete rule and status text. Up to 100 rules and 60,000 characters each. nvll reports CSS that does not apply. nvll pages and local files cannot have rules.",
              "how": "Menu → Tools → Custom CSS for this site.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-115"
            }
          ]
        },
        {
          "name": "Appearance and layout",
          "anchor": "group-appearance-and-layout",
          "items": [
            {
              "name": "Theme",
              "what": "Chooses Dark, Light or System. System follows the Windows light or dark setting. The default is System.",
              "how": "Settings → Appearance → Theme.",
              "setting": "Theme",
              "status": "",
              "note": "",
              "anchor": "fn-browser-116"
            },
            {
              "name": "Dark tone",
              "what": "Chooses Graphite or Ink. Ink uses true black for OLED screens. It applies when the theme is dark.",
              "how": "Settings → Appearance → Dark tone.",
              "setting": "Dark tone",
              "status": "",
              "note": "",
              "anchor": "fn-browser-117"
            },
            {
              "name": "Density",
              "what": "Chooses Comfortable or Compact spacing for internal pages.",
              "how": "Settings → Appearance → Density.",
              "setting": "Density",
              "status": "",
              "note": "",
              "anchor": "fn-browser-118"
            },
            {
              "name": "Interface animations",
              "what": "Turns short fades and slides on or off for tabs, side panels and internal pages. nvll also follows the Windows animation setting. Off gives a still interface.",
              "how": "Settings → Appearance → Interface animations.",
              "setting": "Interface animations",
              "status": "",
              "note": "",
              "anchor": "fn-browser-119"
            },
            {
              "name": "Show the bookmarks bar",
              "what": "Shows or hides the bookmarks bar under the toolbar. The bar stays hidden while there are no bookmarks.",
              "how": "Settings → Appearance → Show the bookmarks bar.",
              "setting": "Show the bookmarks bar",
              "status": "",
              "note": "",
              "anchor": "fn-browser-120"
            },
            {
              "name": "Vertical tabs",
              "what": "Moves the tab strip to a column on the left. Turn it off to bring the top strip back.",
              "how": "Settings → Appearance → Vertical tabs.",
              "setting": "Vertical tabs",
              "status": "",
              "note": "",
              "anchor": "fn-browser-121"
            },
            {
              "name": "Tab sounds",
              "what": "Plays a short quiet tone when a tab opens, closes or switches. Start tabs stay quiet. On by default.",
              "how": "Settings → Appearance → Tab sounds.",
              "setting": "Tab sounds",
              "status": "",
              "note": "",
              "anchor": "fn-browser-122"
            }
          ]
        },
        {
          "name": "Search, start page and weather",
          "anchor": "group-search-start-page-and-weather",
          "items": [
            {
              "name": "Default search engine",
              "what": "Chooses the engine for address bar searches and the new tab search box. Built-in engines are DuckDuckGo (default), Google, Bing, Brave Search and Wikipedia.",
              "how": "Settings → Search engine → Default engine.",
              "setting": "Default engine",
              "status": "",
              "note": "",
              "anchor": "fn-browser-123"
            },
            {
              "name": "Add a custom search engine",
              "what": "Adds an engine from a Name and a search URL. Put {query} where the search term goes. If it is missing, nvll adds q={query}. The new engine joins the list and the Default engine menu.",
              "how": "Settings → Search engine → Add a custom engine → Add engine.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-124"
            },
            {
              "name": "Remove a custom search engine",
              "what": "Removes a custom engine from the list. Built-in engines have no Remove button. If you remove the default engine, nvll switches to the first engine in the list.",
              "how": "Settings → Search engine → Engines → Remove.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-125"
            },
            {
              "name": "New tab address",
              "what": "Sets the page new tabs open. Use nvll://newtab for the built-in page or a web address. Use nvll resets it to nvll://newtab. The Home button still opens the built-in start page.",
              "how": "Settings → Homepage → New tab address.",
              "setting": "New tab address",
              "status": "",
              "note": "",
              "anchor": "fn-browser-126"
            },
            {
              "name": "Startup behaviour",
              "what": "Chooses what happens at launch: Restore previous session reopens the saved tabs and windows after a clean exit; Open the new tab page opens the start page; Open specific pages opens the Startup pages. After a crash, nvll still offers the last tabs in a restore bar.",
              "how": "Settings → Homepage → At startup.",
              "setting": "At startup",
              "status": "",
              "note": "",
              "anchor": "fn-browser-127"
            },
            {
              "name": "Tabs to restore",
              "what": "Chooses All tabs or Active tab only for session restore. Active tab only starts faster and opens the active tab of the first saved window. Other saved tabs stay available from Menu → Tools → Reopen last session until you close nvll.",
              "how": "Settings → Homepage → Tabs to restore.",
              "setting": "Tabs to restore",
              "status": "",
              "note": "",
              "anchor": "fn-browser-128"
            },
            {
              "name": "Startup pages",
              "what": "A list of addresses, one per line, opened at launch when At startup is Open specific pages.",
              "how": "Settings → Homepage → Startup pages.",
              "setting": "Startup pages",
              "status": "",
              "note": "",
              "anchor": "fn-browser-129"
            },
            {
              "name": "Start page (new tab page)",
              "what": "The built-in page at nvll://newtab with a clock and date, an optional weather line, a search box, shortcut tiles, recent pages, bookmarks, a settings button and the version. Press / to focus the search box; Esc clears the box and leaves it.",
              "how": "Open a new tab, press Alt+Home, or type nvll://newtab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-130"
            },
            {
              "name": "Shortcut tiles",
              "what": "Up to 16 tiles on the start page. Click a tile to open its site. Edit shows the edit and remove buttons and an Add tile; drag tiles to reorder them; Done finishes. The tile dialog takes a Name and an Address and accepts http and https addresses only.",
              "how": "Start page → Edit → Add or pencil button, or drag a tile.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-131"
            },
            {
              "name": "Clock",
              "what": "Shows the time and date above the start page search box. Options: 24-hour clock and seconds on the clock.",
              "how": "Settings → Homepage → New tab page → Clock, 24-hour clock, Seconds on the clock.",
              "setting": "Clock, 24-hour clock, Seconds on the clock",
              "status": "",
              "note": "",
              "anchor": "fn-browser-132"
            },
            {
              "name": "Weather",
              "what": "Shows one small line near the start page clock, for example 14°C · Clear · Melbourne, Australia. The provider is Open-Meteo. Results are cached for 15 minutes. When weather is off, nvll makes no weather request. Click the weather line on the start page to open this setting.",
              "how": "Settings → Homepage → New tab page → Weather and Weather place.",
              "setting": "Weather, Weather place",
              "status": "",
              "note": "",
              "anchor": "fn-browser-133"
            },
            {
              "name": "Recently visited on the start page",
              "what": "Shows up to six recent pages from local history. Click one to open it. Private tabs are never listed. The History link opens the History page.",
              "how": "Settings → Homepage → New tab page → Recently visited.",
              "setting": "Recently visited",
              "status": "",
              "note": "",
              "anchor": "fn-browser-134"
            },
            {
              "name": "Bookmarks on the start page",
              "what": "Shows up to six bookmarks. Click one to open it. The All link opens the Bookmarks page.",
              "how": "Settings → Homepage → New tab page → Bookmarks.",
              "setting": "Bookmarks",
              "status": "",
              "note": "",
              "anchor": "fn-browser-135"
            },
            {
              "name": "Start page background",
              "what": "Chooses the background pattern of the start page: Grid, Dots or Plain.",
              "how": "Settings → Homepage → New tab page → Background.",
              "setting": "Background",
              "status": "",
              "note": "",
              "anchor": "fn-browser-136"
            }
          ]
        },
        {
          "name": "Performance and memory",
          "anchor": "group-performance-and-memory",
          "items": [
            {
              "name": "Memory meter",
              "what": "A badge in the toolbar shows how much memory nvll is using across its processes. It updates every 20 seconds. The tooltip gives the total and the process count.",
              "how": "Read the MB badge in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-137"
            },
            {
              "name": "Tabs by memory popup",
              "what": "Shows tabs with approximate renderer memory, Active on the current tab, Asleep on sleeping tabs and a Sleep button on other tabs. The last list is kept so a second open is quick. Click outside or press Esc to close it.",
              "how": "Click the memory badge in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-138"
            },
            {
              "name": "Performance page",
              "what": "Shows live figures every 2 seconds: Memory, CPU, Open tabs, Processes, Startup time and Trackers blocked, plus a process tree with name, PID, memory and CPU. It also has Suspend background tabs, Clear cache and an Engine settings link.",
              "how": "Type nvll://performance in the address bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-139"
            },
            {
              "name": "Performance section in Settings",
              "what": "Shows the same live figures and the tab sleep, cache and engine controls in one place.",
              "how": "Settings → Performance.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-140"
            },
            {
              "name": "Sleep inactive tabs",
              "what": "Puts background tabs to sleep after the idle time. A sleeping tab drops its page and reloads when you pick it. nvll skips the active tab, tabs playing audio, pinned sites, sites on the allow list and tabs with changed form fields. Asleep tabs show a moon mark. On by default.",
              "how": "Settings → Performance → Sleep inactive tabs.",
              "setting": "Sleep inactive tabs",
              "status": "",
              "note": "",
              "anchor": "fn-browser-141"
            },
            {
              "name": "Sleep delay",
              "what": "Sets the idle time before a background tab sleeps, from 1 to 240 minutes. The default is 10 minutes.",
              "how": "Settings → Performance → Sleep a tab after.",
              "setting": "Sleep a tab after",
              "status": "",
              "note": "",
              "anchor": "fn-browser-142"
            },
            {
              "name": "Never sleep these sites",
              "what": "A list of sites, one per line, that automatic sleep skips. Subdomains match too. Up to 200 sites.",
              "how": "Settings → Performance → Never sleep these sites.",
              "setting": "Never sleep these sites",
              "status": "",
              "note": "",
              "anchor": "fn-browser-143"
            },
            {
              "name": "Sleep early when memory is tight",
              "what": "Puts one background tab to sleep before its idle time when memory load is high. On by default.",
              "how": "Settings → Performance → Sleep early when memory is tight.",
              "setting": "Sleep early when memory is tight",
              "status": "",
              "note": "",
              "anchor": "fn-browser-144"
            },
            {
              "name": "Sleep background tabs now",
              "what": "Puts every background tab to sleep at once and releases its page. Picking the tab reloads it. For one tab, use the tab right-click menu Sleep now or the Sleep button in the memory popup.",
              "how": "Settings → Performance → Sleep background tabs, or Performance page → Suspend background tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-145"
            },
            {
              "name": "Disk cache limit",
              "what": "Sets a cache limit in megabytes. 0 leaves the limit to the engine. The default is 512 MB. The change applies after a restart.",
              "how": "Settings → Performance → Disk cache limit.",
              "setting": "Disk cache limit",
              "status": "",
              "note": "",
              "anchor": "fn-browser-146"
            },
            {
              "name": "Hardware acceleration",
              "what": "Uses the GPU for rendering. Turn it off only if pages render incorrectly. The change applies after a restart. On by default.",
              "how": "Settings → Performance → Hardware acceleration.",
              "setting": "Hardware acceleration",
              "status": "",
              "note": "",
              "anchor": "fn-browser-147"
            },
            {
              "name": "Clear cache",
              "what": "Asks for confirmation, then removes cookies, site storage and disk cache. Saved logins, history, bookmarks and downloads stay.",
              "how": "Settings → Performance → Disk cache → Clear cache, or Performance page → Clear cache.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-148"
            },
            {
              "name": "Crash recovery",
              "what": "If a page process ends, nvll loads the tab again. If it stops again within 20 seconds, or the page stops responding, the tab shows an error page with Try again. An asleep tab shows Wake tab.",
              "how": "Automatic. Use Try again or Wake tab on the tab page.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-149"
            }
          ]
        },
        {
          "name": "Updates and about",
          "anchor": "group-updates-and-about",
          "items": [
            {
              "name": "Check for updates now",
              "what": "Checks the update manifest and shows Installed, Latest stable and Released, a progress bar, a status line and the release notes. The status says when you have the latest version, when a version is available, or what failed.",
              "how": "Settings → Updates → Check now, or Settings → About → Check for updates.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-150"
            },
            {
              "name": "Automatic update checks",
              "what": "Checks shortly after launch, then every six hours. On by default.",
              "how": "Settings → Updates → Check automatically.",
              "setting": "Check automatically",
              "status": "",
              "note": "",
              "anchor": "fn-browser-151"
            },
            {
              "name": "Download updates automatically",
              "what": "Starts the update download in the background after a check finds a newer version. nvll never runs the installer without you. On by default.",
              "how": "Settings → Updates → Download automatically.",
              "setting": "Download automatically",
              "status": "",
              "note": "",
              "anchor": "fn-browser-152"
            },
            {
              "name": "Update bar",
              "what": "A bar under the toolbar announces an update. The main button reads Update, Download update, Downloading… or Install and restart. Release notes opens Settings → Updates. Later and X hide the bar.",
              "how": "Use the buttons on the update bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-153"
            },
            {
              "name": "Download and install an update",
              "what": "Download update saves the installer and checks it against the signed SHA-256. Install and restart starts the updater, closes nvll and restarts it. The updater runs the new build's self-test and restores the previous version if the start fails. Works only in the installed copy. A copy installed from the nvll Launcher shelf shows that nvll Launcher handles updates and hides these controls; use Update on the nvll Browser tile.",
              "how": "Settings → Updates → Download update, then Install and restart.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-154"
            },
            {
              "name": "Remind me later",
              "what": "Hides the current update notice. A later check can offer the update again.",
              "how": "Settings → Updates → Remind me later, or the update bar → Later or X.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-155"
            },
            {
              "name": "Update endpoint",
              "what": "Advanced field for the update manifest address. Save keeps a new value. The endpoint must use HTTPS, and a manifest must carry a valid nvll signature before nvll downloads anything. The official endpoint is the nvll site releases/stable.json for x64 and releases/stable-arm64.json for ARM64.",
              "how": "Settings → Updates → Advanced: update endpoint → Save.",
              "setting": "Advanced: update endpoint",
              "status": "",
              "note": "",
              "anchor": "fn-browser-156"
            },
            {
              "name": "Release channel",
              "what": "Settings → Updates shows a Stable chip. The channel value is stable. There is no selector yet for a beta channel.",
              "how": "Settings → Updates → Release channel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-157"
            },
            {
              "name": "Update manifests by architecture",
              "what": "x64 reads releases/stable.json (currently 1.5.0) and ARM64 reads releases/stable-arm64.json (currently 1.3.0). A manifest for the other architecture is rejected.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-158"
            },
            {
              "name": "Release notes for an update",
              "what": "After a check, Settings → Updates lists the release notes from the manifest with a Release date.",
              "how": "Settings → Updates → Release notes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-159"
            },
            {
              "name": "About nvll Browser page",
              "what": "Shows the version, Windows architecture, rendering engine, OS, install folder and profile and data path. It shows a note when this copy was installed from the nvll Launcher shelf. Buttons open the nvll website, release notes, the data folder and the logs folder.",
              "how": "Type nvll://about in the address bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-160"
            },
            {
              "name": "About page in Settings",
              "what": "Shows version, engine, OS, install folder, data folder and downloads folder. Actions: Open nvll website, Open data folder, Open logs, Set as default browser and Check for updates.",
              "how": "Settings → About nvll Browser.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-161"
            },
            {
              "name": "Set as default browser",
              "what": "Opens the Windows default apps screen or the nvll default-apps page so you can choose nvll. Windows asks for confirmation; nvll never changes the default silently. The button is disabled when nvll is not installed, and the status line says so.",
              "how": "Settings → About nvll Browser → Set as default browser.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-162"
            },
            {
              "name": "Open data folder and logs",
              "what": "Opens the nvll data folder or the logs folder in Explorer.",
              "how": "Settings → About nvll Browser → Open data folder or Open logs, or the same buttons on nvll://about.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-163"
            }
          ]
        },
        {
          "name": "Keyboard and mouse",
          "anchor": "group-keyboard-and-mouse",
          "items": [
            {
              "name": "Window and tab shortcuts",
              "what": "Ctrl+T new tab; Ctrl+N new window; Ctrl+Shift+N new private window; Ctrl+W close tab; Ctrl+Shift+T reopen closed tab; Ctrl+Tab next tab; Ctrl+Shift+Tab previous tab; Ctrl+1 to Ctrl+8 select tab 1 to 8; Ctrl+9 select the last tab; Ctrl+Shift+A search open tabs; Ctrl+Shift+S split view; Alt+F4 close window.",
              "how": "Press the keys.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-164"
            },
            {
              "name": "Page shortcuts",
              "what": "Ctrl+L focus the address bar; Ctrl+F find in page; F3 and Shift+F3 next or previous match; Ctrl+P print; Ctrl+plus, Ctrl+minus and Ctrl+0 zoom; Ctrl+D bookmark; Ctrl+H history; Ctrl+, settings; Ctrl+Shift+B bookmarks panel; Ctrl+J downloads; Alt+Left back; Alt+Right forward; Alt+Home start page; F5 reload; Ctrl+Shift+L notes panel; Ctrl+Shift+Q quiet mode; Esc stops loading, leaves quiet mode, closes find, closes suggestion lists or leaves the address bar.",
              "how": "Press the keys.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-165"
            },
            {
              "name": "Bookmarks manager shortcut label",
              "what": "The Settings → Shortcuts & gestures → Always on table lists Ctrl+Shift+B as Bookmarks manager, but the shortcut opens the Bookmarks panel. Use Menu → Bookmarks → Manage bookmarks or Manage all in the panel for the bookmarks page.",
              "how": "Ctrl+Shift+B opens the bookmarks panel.",
              "setting": "",
              "status": "",
              "note": "Label mismatch in the Settings shortcut table: Ctrl+Shift+B opens the bookmarks panel, not the bookmarks manager page.",
              "anchor": "fn-browser-166"
            },
            {
              "name": "New private tab label",
              "what": "The Settings → Shortcuts & gestures → Always on table lists Ctrl+Shift+N as New private tab, but the shortcut opens a new private window. There is no button to open a private tab inside a normal window.",
              "how": "Ctrl+Shift+N opens a new private window.",
              "setting": "",
              "status": "",
              "note": "Label mismatch in the Settings shortcut table: Ctrl+Shift+N opens a new private window; there is no private-tab action in a normal window.",
              "anchor": "fn-browser-167"
            },
            {
              "name": "Change a keyboard shortcut",
              "what": "The Settings → Shortcuts & gestures table lists 13 configurable actions: Back, Forward, Reload, Start page, New tab, Close tab, Reopen closed tab, Next tab, Previous tab, Split view, Downloads, Notes panel and Quiet mode. Click the keys button, press the new combination, or press Esc to cancel. Changes work at once.",
              "how": "Settings → Shortcuts & gestures → click a keys button.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-168"
            },
            {
              "name": "Change a mouse gesture",
              "what": "Click a gesture button, then hold the right mouse button and draw a short path. L is left, R is right, U is up and D is down. Up to four directions. Esc cancels. Gestures work on web pages, not on nvll pages.",
              "how": "Settings → Shortcuts & gestures → click a gesture button, then right-drag on a web page.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-169"
            },
            {
              "name": "Reset shortcuts and gestures",
              "what": "Reset next to one action puts its key and gesture back to the default. Reset all resets every action.",
              "how": "Settings → Shortcuts & gestures → Reset or Reset all.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-170"
            },
            {
              "name": "Default mouse gestures",
              "what": "Back L; Forward R; Reload D; Start page has no gesture; New tab U; Close tab LD; Reopen closed tab RD; Next tab UR; Previous tab UL; Split view UD; Downloads DU; Notes panel LR; Quiet mode RL.",
              "how": "Hold the right mouse button on a web page and draw the letters.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-171"
            },
            {
              "name": "Tab right-click menu",
              "what": "Duplicate tab, Sleep now, Close tab, Close other tabs, Close tabs to the right, Undo closed tab, Reload, Copy link, Save page…, View source, and Bookmark this page or Remove bookmark (only the one that applies shows). Items are disabled or hidden when they do not apply to that tab.",
              "how": "Right-click a tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-172"
            },
            {
              "name": "Page right-click menu",
              "what": "Back, Forward, Reload, Copy link, Save page…, View source and Bookmark this page or Remove bookmark. nvll shows this menu only on the plain page background. Right-clicks in text fields, on links or images keep the WebView2 menu for cut, copy, paste, spell-check and Copy image.",
              "how": "Right-click the plain background of a web page.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-173"
            },
            {
              "name": "Window and mouse actions",
              "what": "Drag the title band to move the window. Double-click the title band to maximize or restore. Turn the mouse wheel over the tab strip to scroll it. Middle-click a tab to close it. Drag a tab to reorder it.",
              "how": "Mouse actions on the window, tab strip and tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-174"
            }
          ]
        },
        {
          "name": "Settings, data and command line",
          "anchor": "group-settings-data-and-command-line",
          "items": [
            {
              "name": "Settings page",
              "what": "One page with sections: Appearance, Search engine, Homepage, Privacy, Security, Downloads, Bookmarks, History, Onion mode, Performance, Updates, Shortcuts & gestures and About nvll Browser. Changes save automatically and show Saving… and Saved in the header. The top bar links to New tab, History and Downloads.",
              "how": "Press Ctrl+,, choose Menu → Settings, click the gear on the start page, or type nvll://settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-175"
            },
            {
              "name": "nvll:// addresses",
              "what": "nvll://newtab, nvll://settings, nvll://bookmarks, nvll://history, nvll://downloads, nvll://passwords, nvll://performance and nvll://about. Add #privacy, #security, #onion, #downloads, #bookmarks, #history, #performance, #updates, #shortcuts or #about to open a Settings section.",
              "how": "Type the address in the address bar or follow links on nvll pages.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-176"
            },
            {
              "name": "Open nvll with a web address",
              "what": "Opens one or more addresses in tabs. When nvll is already running, an address sent from another app or a second launch goes to the last active window as a new tab. A second launch with no address opens a new window.",
              "how": "Pass an address on the command line, or use Open with in Windows.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-177"
            },
            {
              "name": "Portable data folder",
              "what": "Set NVLL_DATA_DIR to keep all nvll data in another folder, including vault.dat. A copy with a different data folder runs beside the installed copy and has its own single-instance lock. The vault file works on another PC with the same master password because it does not depend on the Windows account.",
              "how": "Set the NVLL_DATA_DIR environment variable before you start nvll-browser.exe.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-178"
            },
            {
              "name": "Where nvll keeps data",
              "what": "By default, the local app data folder %LOCALAPPDATA%\\nvll holds settings.json, bookmarks.json, history.json, downloads.json, session.json, notes.json, reading-list.json, site-css.json and vault.dat. The WebView2 profile is in browser\\default and logs are in logs. Settings → About shows the exact folders on this PC.",
              "how": "Settings → About nvll Browser, or the buttons Open data folder and Open logs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-179"
            }
          ]
        },
        {
          "name": "Command bar",
          "anchor": "group-command-bar",
          "items": [
            {
              "name": "Open the command bar",
              "what": "Opens a keyboard-only bar that finds a tab, bookmark, setting or page and runs it. Focus goes to the search box.",
              "how": "Press Ctrl+K, or choose Menu → Tools → Command bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-180"
            },
            {
              "name": "Search commands",
              "what": "Filters tabs, bookmarks, Settings sections, nvll pages and recent history pages as you type. The count line shows how many results match.",
              "how": "Type in the command bar search box after pressing Ctrl+K.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-181"
            },
            {
              "name": "Move through results",
              "what": "Moves the selection down or up the result list.",
              "how": "Press Down or Up in the command bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-182"
            },
            {
              "name": "Run a result",
              "what": "Runs the selected command: switches to a tab, opens a bookmark or page in a new tab, or opens a Settings section.",
              "how": "Press Enter in the command bar, or double-click a result.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-183"
            },
            {
              "name": "Find a tab",
              "what": "Lists every open tab with its title and address. Running one switches to that tab.",
              "how": "Press Ctrl+K, type part of the tab title or address, then press Enter on a Tab result.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-184"
            },
            {
              "name": "Find a bookmark",
              "what": "Lists saved bookmarks with their address. Running one opens the bookmark in a new tab.",
              "how": "Press Ctrl+K, type part of the bookmark title or address, then press Enter on a Bookmark result.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-185"
            },
            {
              "name": "Find a setting",
              "what": "Lists Settings sections: Appearance, Search engine, Homepage, Privacy and content blocking, Security and vault, Onion mode, Downloads, Bookmarks settings, History settings, Performance, Updates, Shortcuts and gestures and About nvll Browser. Running one opens nvll://settings with that section anchor.",
              "how": "Press Ctrl+K, type the setting name, then press Enter on a Setting result.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-186"
            },
            {
              "name": "Find a page",
              "what": "Lists built-in pages (New tab, Bookmarks, History, Downloads, Passwords, Performance, About, Settings) and recent history pages. Running an internal page opens it with OpenInternal; a history page opens in a new tab.",
              "how": "Press Ctrl+K, type a page title or address, then press Enter on a Page result.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-187"
            },
            {
              "name": "Open typed address or search",
              "what": "When the typed text is not a listed command, the Open result appears at the end of the list. Running it navigates the active tab with the address bar rules: a URL or domain opens the site, other text searches with the default engine.",
              "how": "Press Ctrl+K, type an address or search words, then press Enter on Open.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-188"
            },
            {
              "name": "Close the command bar",
              "what": "Closes the bar without running anything. Clicking outside the bar closes it too.",
              "how": "Press Esc, or press Ctrl+K again.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-browser-189"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-18",
          "version": "1.5.0",
          "title": "Back as its own download, with the refreshed look.",
          "summary": "nvll Browser is a separate shelf app again, with its own release. It keeps the full feature set and the refreshed near-black and grey look, and opens a saved site from nvll Sites in a clean frame with no browser bars.",
          "points": [
            "Separate downloadable app on the nvll Launcher shelf",
            "Refreshed near-black and grey look with purple focus and selection",
            "Tabs, workspaces, split view, notes panel, downloads, vault and private windows",
            "Quiet mode, gestures, shortcuts, history, bookmarks and session restore",
            "Clean site frame with Back to Sites for nvll Sites"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "1.4.4",
          "title": "Shared icon, window memory and tab restore.",
          "summary": "nvll Browser uses the shared browser glyph in its window, tab and tray, reopens at its last size, position and monitor, and accepts --restore-last to bring back the previous tabs. It follows the shared themes and accent hue.",
          "points": [
            "Shared Browser globe icon",
            "Reopens at saved size and position",
            "Restores tabs with --restore-last",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.4.3",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.4.2",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.4.1",
          "title": "Quiet tabs, one site at a time.",
          "summary": "Idle tabs drop their page after the set time and reload when picked. The shield now applies to one site only.",
          "points": [
            "Idle tab sleep",
            "Per-site shield",
            "1 to 240 minutes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.4.0",
          "title": "One key for everything.",
          "summary": "Ctrl+K opens a command bar. It finds tabs, bookmarks, history, settings and common actions.",
          "points": [
            "Ctrl+K command bar",
            "Tabs and bookmarks",
            "Browser actions"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "1.3.8",
          "title": "Updates from the site.",
          "summary": "Browser updates now come from the GitHub Pages manifest. The update check reads the same site files as the launcher.",
          "points": [
            "Site manifest",
            "Signed updates"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.3.2",
          "title": "A shorter menu.",
          "summary": "The three-dot menu has 13 rows. The rest sit in submenus, and settings moved to the Settings page.",
          "points": [
            "Grouped menu",
            "Submenus",
            "Settings pages"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.3.1",
          "title": "Fits on a shelf.",
          "summary": "nvll Browser joins the nvll Launcher shelf. Read aloud sits in one bar, and focus outlines show again.",
          "points": [
            "Launcher shelf",
            "Read aloud",
            "Visible focus"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.2.7",
          "title": "More ways to keep a page.",
          "summary": "Adds an offline reading list, tab search, weather on the start page, per-site CSS and a shield switch.",
          "points": [
            "Reading list",
            "Tab search",
            "Per-site CSS",
            "Shield switch"
          ]
        },
        {
          "date": "2026-12-10",
          "version": "1.2.0",
          "title": "Privacy got quieter.",
          "summary": "Adds filter lists, a local password vault and a Privacy page with filter status.",
          "points": [
            "Filter lists",
            "Saved logins",
            "Filter status"
          ]
        },
        {
          "date": "2026-12-09",
          "version": "1.1.0",
          "title": "Find, zoom, print.",
          "summary": "Adds find in page with a match count, page zoom, print and reopen closed tab.",
          "points": [
            "Find in page",
            "Page zoom",
            "Print"
          ]
        },
        {
          "date": "2026-12-09",
          "version": "1.0.0",
          "title": "The first stable.",
          "summary": "Tabs, bookmarks, history, downloads, private tabs and tracker blocking, with signed updates.",
          "points": [
            "Windows x64",
            "Signed updates",
            "Local data"
          ]
        }
      ],
      "notIncluded": [
        "Settings → Shortcuts & gestures → Always on lists 'New private tab' for Ctrl+Shift+N. The shortcut opens a new private window, and there is no private-tab action inside a normal window. The docs list the real action as New private window.",
        "Settings → Shortcuts & gestures → Always on lists Ctrl+Shift+B as 'Bookmarks manager'. The shortcut opens the Bookmarks panel. The docs list the real action and point to Menu → Bookmarks → Manage bookmarks for the Bookmarks page.",
        "The Reload tooltip and tab menu show Ctrl+R, but Ctrl+R is not bound in the code. Reload is F5 by default (configurable in Settings → Shortcuts & gestures). The docs state F5 and note the mismatch."
      ]
    },
    {
      "id": "files",
      "name": "nvll Files",
      "shortDescription": "Windows file manager with tabs, split panes, search, previews, a disk map and a Recycle Bin.",
      "version": "1.2.8",
      "size": "66.4 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "files.html",
      "guide": {
        "firstStart": [
          "Open nvll Files from the Start menu or from nvll Launcher.",
          "The first window opens in your home folder with one tab.",
          "The sidebar lists Quick access, the drives under This PC, and Favourites.",
          "Use the address box or the sidebar to go to another folder.",
          "The preview pane is on by default. Select a file to see its preview.",
          "Choose Details, Grid or Map in the toolbar to change how the folder looks."
        ],
        "basicJob": {
          "title": "Copy a file to another folder",
          "steps": [
            "Open the folder that holds the file.",
            "Click the file once to select it. Hold Ctrl to select more items.",
            "Click Copy in the toolbar, or press Ctrl+C.",
            "Open the target folder. Use another tab, or turn on Split to show two panes.",
            "Click Paste, or press Ctrl+V.",
            "If the folder already has an item with that name, nvll Files adds \" (2)\" to the new name."
          ]
        },
        "tasks": [
          {
            "title": "Find a file in a folder and its subfolders",
            "steps": [
              "Open the folder where the search should start.",
              "Click the search box, or press Ctrl+F.",
              "Type part of the file name. Results appear as you type.",
              "The status bar shows the number of results. The search stops at 4000 matches.",
              "Press Esc in the search box, or click Clear search, to go back to the folder."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Rename an item",
            "steps": [
              "Select one item in the list.",
              "Press F2, click Rename in the toolbar, or right-click the item and choose Rename.",
              "Type the new name and press Enter."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Delete an item",
            "steps": [
              "Select the items you want to remove.",
              "Click Delete in the toolbar, press Delete, or right-click and choose Delete. The items go to the Recycle Bin.",
              "To delete for good, press Shift+Delete and confirm the warning. Items deleted this way do not go to the Recycle Bin."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Move a file between two folders",
            "steps": [
              "Click Split in the toolbar to show a second pane.",
              "Open the source folder in one pane and the target folder in the other.",
              "Select the file in the source pane and press Ctrl+X.",
              "Click in the target pane and press Ctrl+V.",
              "You can also drag the file from one pane onto the other pane."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Pin a folder to the sidebar",
            "steps": [
              "Open the folder you want to keep.",
              "Click Pin current folder at the bottom of the sidebar.",
              "The folder appears under Favourites. Click it to open it in the active pane.",
              "To remove it, right-click it under Favourites and choose Unpin from favourites."
            ],
            "anchor": "task-5"
          },
          {
            "title": "See what takes space in a folder",
            "steps": [
              "Open the folder you want to measure.",
              "Click Map in the toolbar. The map sizes each block by the bytes in the item, including files in subfolders.",
              "Hover over a block to see its size and full path in the strip under the map.",
              "Click a folder block to open that folder and see its own map.",
              "Click Details or Grid in the toolbar to go back to the file list."
            ],
            "anchor": "task-6"
          },
          {
            "title": "Preview a photo or a text file",
            "steps": [
              "If the preview pane is hidden, click Preview in the toolbar.",
              "Select one file. An image shows in the preview pane. A text file shows its first 800 lines with line numbers.",
              "To clear the preview, press Esc while the file list has focus."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Send a file to another nvll app",
            "steps": [
              "Open the folder that holds the file and right-click the file once.",
              "Move the pointer to Send to and pick nvll Editor, nvll Notes or nvll Board.",
              "nvll Editor opens the file in a tab. nvll Notes copies a .md or .txt file into the vault and opens it. nvll Board puts the file on the board as a file or image card and saves the board.",
              "The status line at the bottom of nvll Files says where the file was sent. If the app is not installed, it says so instead."
            ],
            "anchor": "task-8"
          }
        ]
      },
      "groups": [
        {
          "name": "Tabs",
          "anchor": "group-tabs",
          "items": [
            {
              "name": "New tab",
              "what": "Opens a new tab in the same folder as the active tab. There is no keyboard shortcut for a new tab.",
              "how": "Click + at the right end of the tab strip.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-1"
            },
            {
              "name": "Switch tabs",
              "what": "Makes another tab active and shows its folder.",
              "how": "Click the tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-2"
            },
            {
              "name": "Close a tab",
              "what": "Closes the tab. If it is the only tab in the pane, the pane goes back to your home folder.",
              "how": "Click the x on the tab, middle-click the tab, or right-click the tab and choose Close tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-3"
            },
            {
              "name": "Close other tabs",
              "what": "Closes every other tab in the same pane and keeps the chosen tab open.",
              "how": "Right-click the tab and choose Close other tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-4"
            }
          ]
        },
        {
          "name": "Navigation",
          "anchor": "group-navigation",
          "items": [
            {
              "name": "Back",
              "what": "Goes to the previous folder in this tab's history.",
              "how": "Back arrow in the pane bar, or Alt+Left.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-5"
            },
            {
              "name": "Forward",
              "what": "Goes to the next folder in this tab's history.",
              "how": "Forward arrow in the pane bar, or Alt+Right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-6"
            },
            {
              "name": "Up",
              "what": "Goes to the parent folder. Disabled at a drive root.",
              "how": "Up arrow in the pane bar, or Alt+Up.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-7"
            },
            {
              "name": "Go to a path",
              "what": "Opens the folder you type in the address box. Environment variables and quotes are accepted. Esc puts the current path back.",
              "how": "Click the address box or press Ctrl+L, type the path, then press Enter or click Go to this path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-8"
            },
            {
              "name": "Refresh the folder",
              "what": "Reads the current folder again. If a search is active, it runs the search again.",
              "how": "F5, or right-click empty space and choose Refresh.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-9"
            },
            {
              "name": "Current folder label",
              "what": "Shows the name of the current folder in the title band. Hover over it to see the full path.",
              "how": "Automatic in the title band.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-10"
            }
          ]
        },
        {
          "name": "Sidebar and favourites",
          "anchor": "group-sidebar-and-favourites",
          "items": [
            {
              "name": "Quick access",
              "what": "Opens Desktop, Documents, Downloads, Pictures, Music or Videos in the active pane. Downloads points to the Downloads folder in your user profile.",
              "how": "Click a link under Quick access in the sidebar. The folder opens in the active pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-11"
            },
            {
              "name": "This PC drives",
              "what": "Lists each ready drive with its volume label and drive letter.",
              "how": "Click a drive under This PC in the sidebar to open its root folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-12"
            },
            {
              "name": "Pin a folder",
              "what": "Adds the current folder to Favourites in the sidebar. The list is saved for the next start.",
              "how": "Click Pin current folder at the bottom of the sidebar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-13"
            },
            {
              "name": "Open a pinned folder",
              "what": "Opens a folder from Favourites in the active pane.",
              "how": "Click the folder under Favourites in the sidebar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-14"
            },
            {
              "name": "Unpin a folder",
              "what": "Removes a folder from Favourites.",
              "how": "Right-click the folder under Favourites and choose Unpin from favourites.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-15"
            },
            {
              "name": "Resize the sidebar",
              "what": "Changes the width of the sidebar. The width returns to the default on the next start.",
              "how": "Drag the divider between the sidebar and the file panes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-16"
            }
          ]
        },
        {
          "name": "Files and folders",
          "anchor": "group-files-and-folders",
          "items": [
            {
              "name": "Open an item",
              "what": "A folder opens in the same tab. A file opens with its Windows default app. A supported text file opens in nvll Editor when the Text files button is on.",
              "how": "Double-click the item, select it and press Enter, or right-click it and choose Open.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-17"
            },
            {
              "name": "Open in a new tab",
              "what": "Opens the selected folder in a new tab, or the folder that holds the selected file.",
              "how": "Right-click an item and choose Open in a new tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-18"
            },
            {
              "name": "Open with nvll Editor",
              "what": "Opens the selected text file in nvll Editor. This menu item is enabled only for supported text file types and works even when the Text files button is off.",
              "how": "Right-click a text file and choose Open with nvll Editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-19"
            },
            {
              "name": "Open with",
              "what": "Shows the Windows Open with dialog for the selected file.",
              "how": "Right-click a file and choose Open with…",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-20"
            },
            {
              "name": "Reveal in Explorer",
              "what": "Opens File Explorer with the selected item selected.",
              "how": "Right-click an item and choose Reveal in Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-21"
            },
            {
              "name": "Copy path",
              "what": "Copies the full path of the selected item to the clipboard. The status bar says \"Path copied.\"",
              "how": "Right-click an item and choose Copy path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-22"
            },
            {
              "name": "New folder",
              "what": "Asks for a name and creates a folder in the current folder. If the name already exists, nvll Files adds a number such as \" (2)\".",
              "how": "New folder in the toolbar, Ctrl+Shift+N, right-click empty space and choose New folder, or the New folder button shown in an empty folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-23"
            },
            {
              "name": "Rename",
              "what": "Asks for a new name and renames the selected item. Select one item only. A name with characters Windows does not allow, or a name already in use, shows an error.",
              "how": "Select one item, then click Rename in the toolbar, press F2, or right-click the item and choose Rename.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-24"
            },
            {
              "name": "Copy",
              "what": "Puts the selected items on the clipboard for a copy.",
              "how": "Copy in the toolbar, Ctrl+C, or right-click an item and choose Copy.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-25"
            },
            {
              "name": "Cut",
              "what": "Puts the selected items on the clipboard for a move.",
              "how": "Cut in the toolbar, Ctrl+X, or right-click an item and choose Cut.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-26"
            },
            {
              "name": "Paste",
              "what": "Copies or moves the clipboard items into the current folder. It works with items copied or cut in nvll Files, and with files copied in File Explorer. Name clashes get a number such as \" (2)\". A cut into the same folder is refused.",
              "how": "Paste in the toolbar, Ctrl+V, or right-click and choose Paste (on an item or on empty space).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-27"
            },
            {
              "name": "Delete to the Recycle Bin",
              "what": "Sends the selected items to the Recycle Bin. nvll Files only deletes items that sit directly in the folder you are looking at.",
              "how": "Delete in the toolbar, the Delete key, or right-click an item and choose Delete.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-28"
            },
            {
              "name": "Delete permanently",
              "what": "Deletes the selected items for good after a confirmation dialog. Items deleted this way do not go to the Recycle Bin.",
              "how": "Select the items and press Shift+Delete, then choose Yes in the warning.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-29"
            },
            {
              "name": "Select all",
              "what": "Selects every item in the current list or search results.",
              "how": "Ctrl+A.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-30"
            },
            {
              "name": "Drag and drop",
              "what": "Drag selected items out of the window, or drop files onto the list. A drop on a folder row puts the items in that folder. A drop inside nvll Files moves the items. A drop from File Explorer copies the items. Hold Shift while you start a drag to make an external drop a move.",
              "how": "Drag with the mouse. Drop on a folder row, the other pane, or another app.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-31"
            },
            {
              "name": "Properties",
              "what": "Shows a read-only dialog with Name, Path, Type, Size, Created, Date changed and Attributes (Read-only, Hidden, System, Archive, Folder or Normal). A folder size reads \"Calculated on demand\" until you run Calculate folder sizes.",
              "how": "Right-click an item and choose Properties. Press Esc, Enter or Close to close the dialog.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-32"
            },
            {
              "name": "Empty folder panel",
              "what": "Shows a short hint and a New folder button when the folder has no items.",
              "how": "Automatic when a folder is empty. Click New folder to create one there.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-33"
            }
          ]
        },
        {
          "name": "Views, sorting and sizes",
          "anchor": "group-views-sorting-and-sizes",
          "items": [
            {
              "name": "Details view",
              "what": "Shows items as rows with Name, Size, Type and Date changed columns. This is the default view and it is saved for the next start.",
              "how": "Details in the toolbar, or right-click empty space and choose View then Details.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-34"
            },
            {
              "name": "Grid view",
              "what": "Shows items as large icons in a grid. The choice is saved for the next start.",
              "how": "Grid in the toolbar, or right-click empty space and choose View then Grid.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-35"
            },
            {
              "name": "Sort by column",
              "what": "Sorts the list by Name, Size, Type or Date changed. Click the same column again to reverse the order. An arrow on the header shows the current column and direction. Folders stay at the top. Name sorting is natural (item 2 comes before item 10). The sort is saved for each folder.",
              "how": "Click a column header in Details view.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-36"
            },
            {
              "name": "Sort from the folder menu",
              "what": "Sorts by Name, Date changed, Size or Type. Choosing the current sort column again reverses the order.",
              "how": "Right-click empty space and choose Sort by, then a column.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-37"
            },
            {
              "name": "Calculate folder sizes",
              "what": "Adds up the size of each folder shown in the active pane and writes it in the Size column.",
              "how": "Sizes in the toolbar, or click Hidden in the toolbar and choose Calculate folder sizes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-38"
            },
            {
              "name": "Disk map view",
              "what": "Shows the active pane's current folder as a treemap. Each block is one item, sized by total bytes. A folder block includes all files in its subfolders. Folders with no files still get a small block. The choice is saved for the next start.",
              "how": "Map in the toolbar, or right-click empty space and choose View then Map.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-39"
            },
            {
              "name": "Disk map sizes and limits",
              "what": "Counts file bytes in subfolders, skips inaccessible folders and reparse points, and stops early on very large trees. Very large folders show the largest 160 blocks and say when the scan stopped early.",
              "how": "Open the folder and click Map.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-40"
            },
            {
              "name": "Hover a disk map block",
              "what": "Shows the item name, whether it is a folder or a file, its size and its full path in the strip below the map. The block tooltip repeats the size and path.",
              "how": "Move the pointer over a block.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-41"
            },
            {
              "name": "Open a folder from the disk map",
              "what": "Opens the folder in the active pane and builds a new map for it. Clicking a file block selects the file and shows its preview.",
              "how": "Click a folder block.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-42"
            },
            {
              "name": "Empty folder on the disk map",
              "what": "Shows a plain message instead of blocks when the current folder has no visible items.",
              "how": "Open an empty folder and choose Map.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-43"
            }
          ]
        },
        {
          "name": "Search",
          "anchor": "group-search",
          "items": [
            {
              "name": "Search this folder and below",
              "what": "Searches the current folder and all its subfolders by name as you type. Results replace the file list and update as matches are found. The search stops at 4000 matches. Hidden and system items are included only when those options are on.",
              "how": "Click the search box or press Ctrl+F, type part of a name, then press Enter to start at once.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-44"
            },
            {
              "name": "Clear search",
              "what": "Leaves the search results and shows the current folder again.",
              "how": "Empty the search box, press Esc in the search box, or click Clear search on the No matches panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-45"
            },
            {
              "name": "Move to search results",
              "what": "Passes keyboard focus from the search box to the results list so the arrow keys work.",
              "how": "Press Down in the search box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-46"
            }
          ]
        },
        {
          "name": "Preview pane",
          "anchor": "group-preview-pane",
          "items": [
            {
              "name": "Show or hide the preview pane",
              "what": "Turns the preview pane on or off. The pane is on by default and the choice is saved for the next start.",
              "how": "Preview in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-47"
            },
            {
              "name": "Preview an image",
              "what": "Shows a scaled preview of png, jpg, jpeg, gif, bmp, tif, tiff and ico files. The title line shows the type, size and date changed.",
              "how": "Show the preview pane and select one image file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-48"
            },
            {
              "name": "Preview a text file",
              "what": "Shows the first 800 lines with line numbers in a scrollable pane. Lines longer than 600 characters are cut. Files with a text extension, or files with no extension up to 256 KB, are tried as text.",
              "how": "Show the preview pane and select one text file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-49"
            },
            {
              "name": "Preview a folder or other file type",
              "what": "A folder shows its type, date changed and the note \"Folder. Select a file to preview it.\" Other file types show \"No preview for this file type. Open it to view it.\"",
              "how": "Show the preview pane and select the folder or file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-50"
            },
            {
              "name": "Clear the preview",
              "what": "Resets the preview pane to \"Nothing selected\".",
              "how": "Press Esc while the file list has focus.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-51"
            },
            {
              "name": "Resize the preview pane",
              "what": "Changes the width of the preview pane.",
              "how": "Drag the divider between the file panes and the preview pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-52"
            }
          ]
        },
        {
          "name": "Split view",
          "anchor": "group-split-view",
          "items": [
            {
              "name": "Split",
              "what": "Shows a second file pane beside the first. Each pane has its own tabs, history, address box and search box. Choose Split again to hide the second pane. The state is saved for the next start.",
              "how": "Split in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-53"
            },
            {
              "name": "Switch the active pane",
              "what": "Toolbar actions and keyboard shortcuts act on the active pane. The active pane also controls the title label, the drive free space and the preview.",
              "how": "Click in a pane or focus it from the keyboard.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-54"
            }
          ]
        },
        {
          "name": "Hidden and system files",
          "anchor": "group-hidden-and-system-files",
          "items": [
            {
              "name": "Show hidden files",
              "what": "Shows hidden files and folders: items with the Windows hidden attribute and names that start with a dot. Turning it on also shows system items. The choice is saved for the next start.",
              "how": "Click Hidden in the toolbar and tick Show hidden files.",
              "setting": "Show hidden files",
              "status": "",
              "note": "",
              "anchor": "fn-files-55"
            },
            {
              "name": "Show system files",
              "what": "Shows items with the Windows System attribute. The choice is saved for the next start.",
              "how": "Click Hidden in the toolbar and tick Show system files.",
              "setting": "Show system files",
              "status": "",
              "note": "",
              "anchor": "fn-files-56"
            }
          ]
        },
        {
          "name": "Text files and nvll Editor",
          "anchor": "group-text-files-and-nvll-editor",
          "items": [
            {
              "name": "Text files button",
              "what": "Sets what happens when you open a supported text file. When on (default), the file opens in nvll Editor. When off, it opens with the Windows default app. The button is bright when on and dim when off. If nvll Editor is not installed, the status bar says so and the file does not open. The choice is saved for the next start.",
              "how": "Click Text files in the toolbar. Hover over it to read the current state. Supported files: .txt, .md, .markdown, .json, .py, .js, .ts, .cs, .css, .html, .htm, .xml, .yml, .yaml, .ini, .log, .nvl, .sh, .bat, .ps1 and .csv.",
              "setting": "Text files button",
              "status": "",
              "note": "",
              "anchor": "fn-files-57"
            }
          ]
        },
        {
          "name": "Window, theme and saved state",
          "anchor": "group-window-theme-and-saved-state",
          "items": [
            {
              "name": "Minimize, maximize and close",
              "what": "The window buttons in the top right corner minimize, maximize or restore, and close the app. Closing saves the current state.",
              "how": "Click the window buttons in the top right corner.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-58"
            },
            {
              "name": "Move the window",
              "what": "Drag the title band to move the window. Double-click the title band to maximize or restore it.",
              "how": "Drag or double-click the title band.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-59"
            },
            {
              "name": "Theme",
              "what": "nvll Files follows the Windows app light or dark setting. It changes when Windows changes, and there is no theme option inside the app.",
              "how": "Automatic from the Windows personalisation setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-60"
            },
            {
              "name": "Remember window and layout",
              "what": "Saves the window size, position and maximized state, plus each pane's tabs, active tab, back and forward history, view mode, preview visibility, split state, pinned folders and per-folder sort orders. Saved every 5 seconds and on exit.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-61"
            },
            {
              "name": "Status bar",
              "what": "Shows the current path or action message on the left. On the right it shows the free and total space of the current drive, and the build version with \"Part of the nvll ecosystem\". In release 1.2.3 the version text reads v1.2.1.",
              "how": "Automatic at the bottom of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-62"
            }
          ]
        },
        {
          "name": "Data and folders",
          "anchor": "group-data-and-folders",
          "items": [
            {
              "name": "NVLL_FILES_DATA_DIR",
              "what": "Sets the folder where nvll Files keeps its state file and log, instead of %LOCALAPPDATA%\\nvll\\files.",
              "how": "Set the environment variable before you start the app.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-63"
            },
            {
              "name": "Data files",
              "what": "Keeps state.json (settings, layout, tabs and pinned folders) and files.log (diagnostic log) in %LOCALAPPDATA%\\nvll\\files.",
              "how": "Automatic. Open the folder in nvll Files to inspect the files.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-64"
            }
          ]
        },
        {
          "name": "Send to and command line",
          "anchor": "group-send-to-and-command-line",
          "items": [
            {
              "name": "Send to submenu",
              "what": "A submenu in the file right-click menu with nvll Editor, nvll Notes and nvll Board. It is enabled for files and dimmed for folders.",
              "how": "Right-click a file and point at Send to.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-65"
            },
            {
              "name": "Send to nvll Editor",
              "what": "Starts the installed nvll Editor with the file path so the file opens in a tab.",
              "how": "Right-click a file, Send to, nvll Editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-66"
            },
            {
              "name": "Send to nvll Notes",
              "what": "Starts nvll Notes with the file path. A .md or .txt file is copied into the Notes vault and opened; other file types show a message.",
              "how": "Right-click a file, Send to, nvll Notes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-67"
            },
            {
              "name": "Send to nvll Board",
              "what": "Starts nvll Board with --send-file. Board adds the file as a file card, or as an image card for image types, and saves the board.",
              "how": "Right-click a file, Send to, nvll Board.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-68"
            },
            {
              "name": "Open folder or select file from a link",
              "what": "Accepts --folder PATH to open a folder, or --select PATH to open the folder and select the file. nvll Search and the Video frame grab use these.",
              "how": "Start nvll-files.exe with --folder or --select and a path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-files-69"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.2.8",
          "title": "Shared folder icon, tiny tab icons and window memory.",
          "summary": "nvll Files shows the shared folder glyph in tabs and the window title, reopens at its last size, position and monitor, and follows the built-in themes and accent hue.",
          "points": [
            "Shared Folder icon and tab glyph",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.7",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "Normal Delete in nvll Files now moves files to one shared trash with restore in nvll Today. This build also records open events, follows the shared theme and writes local crash notes.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.6",
          "title": "Send a file to another nvll app.",
          "summary": "Right-click a file in nvll Files and use Send to for nvll Editor, nvll Notes or nvll Board. nvll Files can also open with --folder or --select from other apps.",
          "points": [
            "Send to menu",
            "Editor, Notes, Board",
            "--folder and --select"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.5",
          "title": "See where the space goes.",
          "summary": "The new disk map shows the current folder as blocks sized by bytes. Hover for the path, and click a folder to open it.",
          "points": [
            "Disk map",
            "Size and path on hover",
            "Click to open"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.4",
          "title": "Version 1.2.4.",
          "summary": "A new Windows x64 build with the shared shelf look and faster loading."
        },
        {
          "date": "2026-12-12",
          "version": "1.2.0",
          "title": "Shared shelf look.",
          "summary": "Files gets the shared nvll palette, right-click menus and themed dialogs.",
          "points": [
            "Shared palette",
            "Right-click menus"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "Tabs, split panes, search, previews and the Recycle Bin in a quiet file manager.",
          "points": [
            "Tabs",
            "Split panes",
            "Search",
            "Recycle Bin"
          ]
        }
      ],
      "notIncluded": []
    },
    {
      "id": "notes",
      "name": "nvll Notes",
      "shortDescription": "Markdown notes as plain .md files, with live preview, folders, tags, pinning, search, quick capture, history, a note-link graph, vault ZIP export and password-locked notes.",
      "version": "1.2.8",
      "size": "66.4 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "notes.html",
      "guide": {
        "firstStart": [
          "Install nvll Notes from the nvll Launcher shelf, or unpack the release ZIP and open nvll-notes.exe.",
          "The window opens with a Welcome note. The left sidebar lists pinned notes, notes, folders and tags.",
          "Your notes are plain .md files in %LOCALAPPDATA%\\nvll\\notes.",
          "The Markdown preview is on the right. Press Ctrl+E to hide or show it."
        ],
        "basicJob": {
          "title": "Write and save your first note",
          "steps": [
            "Press Ctrl+N, or click New note.",
            "Type a name and press Enter. nvll Notes makes a .md file with a # heading and opens it.",
            "Click in the text area and type your note in Markdown.",
            "Look at the preview on the right. It shows the formatted note as you type.",
            "Stop typing and wait one moment. The header shows Saving..., then Saved with the time.",
            "Press Ctrl+S to save at once at any time."
          ]
        },
        "tasks": [
          {
            "title": "Find a note",
            "steps": [
              "Press Ctrl+F, or click the Search notes box in the sidebar.",
              "Type a word from the title or the text. Results show as you type.",
              "Double-click a result, or press Down and then Enter, to open the note.",
              "Press Esc to clear the search and go back to the full list."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Put notes in folders and add tags",
            "steps": [
              "Click Folder, or press Ctrl+Shift+N, to make a folder. Type a name and press Enter.",
              "Click a folder row in the sidebar. New notes go in that folder. The footer shows the folder name.",
              "To move a note, drag it onto a folder row, or right-click the note and choose Move to folder.",
              "Type #tag in the note text. The tag appears under TAGS in the sidebar.",
              "Click a tag under TAGS to show every note with that tag."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Take a quick note from another app",
            "steps": [
              "Press Ctrl+Alt+N in any app while nvll Notes is open.",
              "Type the text in the Quick capture window.",
              "Press Ctrl+Enter, or click Save.",
              "nvll Notes saves the note in the Inbox folder, opens it, and lists it in the sidebar."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Restore an older version of a note",
            "steps": [
              "Open the note.",
              "Click History. A menu lists the saved older copies by date and time.",
              "Pick a time. The older text replaces the current text.",
              "The current text is kept as a version first, so you can pick it again in History."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Delete a note or folder and undo it",
            "steps": [
              "Select the note and click Delete, or right-click a folder and choose Delete folder....",
              "Click Delete in the confirmation dialog.",
              "Click Undo in the bar at the bottom within 12 seconds to put the note or folder back.",
              "After 12 seconds, or after you close the app, the deleted item is removed."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Import and export notes",
            "steps": [
              "Click Import and pick one or more .md or .txt files. They are copied into the current folder as .md files.",
              "Click Export to save the open note as a .md or .txt file where you pick.",
              "Right-click a folder and choose Export notes in this folder... to save every note in that folder as a .md file in the folder you pick."
            ],
            "anchor": "task-6"
          },
          {
            "title": "See how notes link to each other",
            "steps": [
              "Open a note and add a Markdown link to another note, for example [Planning](Planning.md) or [Ideas](sub/Ideas.md). The target is a normal .md file in your notes folder.",
              "Click Graph in the toolbar, or press Ctrl+G. The graph shows every note as a node and each note link as a line.",
              "Drag a node to move it. Drag empty space to pan. Use the mouse wheel, or Zoom in and Zoom out, to change the size.",
              "Click a node to open that note in the editor. Click Close, or press Esc, to return to the note.",
              "Links to web pages, anchors and missing notes do not make lines, and links inside code blocks are ignored."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Export the whole vault as one ZIP",
            "steps": [
              "Click Export vault in the toolbar.",
              "Pick a file name for the .zip file and click Save.",
              "Open the ZIP. Every note is a .md file with the same folder paths as in the vault.",
              "The .app folder is left out, so settings, the vault password file and version history stay out of the export."
            ],
            "anchor": "task-8"
          },
          {
            "title": "Lock a note with the vault password",
            "steps": [
              "Open the note and click Lock in the toolbar.",
              "The first lock asks you to make a vault password of at least 6 characters. Later locks ask for the same password.",
              "The sidebar shows a lock mark and the note header says locked. A locked note stays marked locked after you open it and after a restart.",
              "When you open a locked note, enter the vault password. A wrong password keeps the note closed and keeps the dialog open.",
              "To remove a lock, open the note, click Remove lock and enter the vault password.",
              "The password is stored only as a PBKDF2-SHA256 hash in .app/vault.json. There is no password reset: if you forget it, delete .app/vault.json to clear the lock."
            ],
            "anchor": "task-9"
          },
          {
            "title": "Open a note sent from Files or nvll Search",
            "steps": [
              "In nvll Files, right-click a .md or .txt file and pick Send to, then nvll Notes. In nvll Search, find a note and press Enter.",
              "If the note is already in the Notes vault, nvll Notes opens it. A note outside the vault is copied into the vault first and then opened.",
              "The status line says that the file was imported or opened from Send to."
            ],
            "anchor": "task-10"
          }
        ]
      },
      "groups": [
        {
          "name": "Sidebar and notes list",
          "anchor": "group-sidebar-and-notes-list",
          "items": [
            {
              "name": "Open a note",
              "what": "Loads the note into the editor and the preview. The open note has the accent background in the sidebar.",
              "how": "Click a note title in the sidebar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-1"
            },
            {
              "name": "Pinned list",
              "what": "Shows pinned notes at the top of the sidebar under PINNED.",
              "how": "Sidebar, PINNED section.",
              "setting": "state.json Pinned",
              "status": "",
              "note": "",
              "anchor": "fn-notes-2"
            },
            {
              "name": "Notes list",
              "what": "Shows notes that are not in a folder under NOTES. Notes in folders sit below each folder row.",
              "how": "Sidebar, NOTES section.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-3"
            },
            {
              "name": "Folder rows",
              "what": "Lists each folder in the notes folder. A folder row with subfolders is indented.",
              "how": "Sidebar, folder rows below the notes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-4"
            },
            {
              "name": "Choose the folder for new notes",
              "what": "Sets the folder that receives new notes and imported files. The footer shows New notes in that folder. It does not filter the list.",
              "how": "Click a folder row, or right-click the folder and choose Open.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-5"
            },
            {
              "name": "Tag list",
              "what": "Lists every tag found in the notes, in lowercase, under TAGS.",
              "how": "Sidebar, TAGS section. Type #tag in a note to add one.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-6"
            },
            {
              "name": "Resize the sidebar",
              "what": "Changes the sidebar width. The app saves the width.",
              "how": "Drag the divider between the sidebar and the editor. Minimum width is 180 px.",
              "setting": "state.json SidebarWidth",
              "status": "",
              "note": "",
              "anchor": "fn-notes-7"
            },
            {
              "name": "Empty state",
              "what": "Shows No note open with a New note button when no note is open.",
              "how": "Start with an empty notes folder, or open no note.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-8"
            },
            {
              "name": "Welcome note",
              "what": "Makes a Welcome.md file when the notes folder has no .md files.",
              "how": "Start nvll Notes for the first time with an empty notes folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-9"
            },
            {
              "name": "Startup note",
              "what": "Opens the note you had open last, or the first note by title.",
              "how": "Start nvll Notes.",
              "setting": "state.json LastNote",
              "status": "",
              "note": "",
              "anchor": "fn-notes-10"
            }
          ]
        },
        {
          "name": "Create, rename and arrange notes",
          "anchor": "group-create-rename-and-arrange-notes",
          "items": [
            {
              "name": "New note",
              "what": "Asks for a name, makes <name>.md with a # heading, and opens it in the current folder. A duplicate name gets a number suffix.",
              "how": "Click New note, press Ctrl+N, click New note in the empty state, or right-click a note or folder and choose New note in this folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-11"
            },
            {
              "name": "New folder",
              "what": "Asks for a name and makes a folder inside the current folder. New notes then go in the new folder.",
              "how": "Click Folder, press Ctrl+Shift+N, or right-click a note or folder and choose New folder here or New folder inside.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-12"
            },
            {
              "name": "Rename note",
              "what": "Changes the file name on disk and the first # heading. Pinned entries and version history follow the note.",
              "how": "Click Rename, press F2 when focus is not in a text box, or right-click the note and choose Rename....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-13"
            },
            {
              "name": "Pin or unpin a note",
              "what": "Puts the note at the top under PINNED, or takes it out of that list. nvll Notes saves the list.",
              "how": "Click Pin, press Ctrl+P, or right-click the note and choose Pin to the top or Unpin.",
              "setting": "state.json Pinned",
              "status": "",
              "note": "",
              "anchor": "fn-notes-14"
            },
            {
              "name": "Duplicate note",
              "what": "Copies the note beside itself with copy in the file name and heading, and opens the copy.",
              "how": "Right-click the note and choose Duplicate.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-15"
            },
            {
              "name": "Move note to a folder",
              "what": "Moves the note file into another folder. Pinned entries and the open note follow it.",
              "how": "Right-click the note and choose Move to folder, then pick a folder. Choose Notes (no folder) to move it out of a folder. Choose New folder... to make a new folder in the notes root and move the note there.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-16"
            },
            {
              "name": "Drag a note to a folder",
              "what": "Moves the note into the folder you drop it on.",
              "how": "Drag a note row from the sidebar and drop it on a folder row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-17"
            },
            {
              "name": "Note title",
              "what": "The title is the first non-empty line when that line starts with # . If not, the title is the file name.",
              "how": "Type a # Title line at the top of the note.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-18"
            },
            {
              "name": "Auto-save",
              "what": "Saves the note about 0.65 seconds after you stop typing. The header shows Saving... and then Saved with the time. It also saves when the window loses focus, when you open another note, and when you close the window.",
              "how": "Type in the editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-19"
            },
            {
              "name": "Save now",
              "what": "Saves the open note at once and shows Saved with the time.",
              "how": "Press Ctrl+S.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-20"
            },
            {
              "name": "Text editor",
              "what": "Plain text editing with word wrap. Enter makes a new line and Tab inserts a tab. Spell check is off.",
              "how": "Click in the text area and type or paste text.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-21"
            },
            {
              "name": "Undo and redo in the editor",
              "what": "Steps back or forward in the editor text.",
              "how": "Press Ctrl+Z for undo and Ctrl+Shift+Z for redo while the editor has focus.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-22"
            }
          ]
        },
        {
          "name": "Markdown preview",
          "anchor": "group-markdown-preview",
          "items": [
            {
              "name": "Show or hide the preview",
              "what": "Shows or hides the Markdown preview pane on the right. nvll Notes saves the choice.",
              "how": "Click Preview, or press Ctrl+E.",
              "setting": "state.json PreviewVisible",
              "status": "",
              "note": "",
              "anchor": "fn-notes-23"
            },
            {
              "name": "Live preview",
              "what": "Renders the note text as Markdown about 0.22 seconds after a change.",
              "how": "Keep the preview on and type in the editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-24"
            },
            {
              "name": "Headings and paragraphs",
              "what": "Renders # to ###### headings and plain paragraphs.",
              "how": "Start a line with # and a space. Use 1 to 6 # marks for the heading level.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-25"
            },
            {
              "name": "Bullets and numbered lists",
              "what": "Renders a bullet for lines that start with -, * or +, and a numbered item for lines that start with a number and a dot.",
              "how": "Start a line with - , * , + , or 1. in the editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-26"
            },
            {
              "name": "Quotes",
              "what": "Renders a quoted paragraph with a line on the left.",
              "how": "Start a line with > and a space.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-27"
            },
            {
              "name": "Code blocks",
              "what": "Renders text between two lines of three backticks in a monospace box.",
              "how": "Put ``` on a line before and after the code.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-28"
            },
            {
              "name": "Inline formatting",
              "what": "Renders **bold**, *italic*, `inline code`, ~~strikethrough~~, and [text](url) links.",
              "how": "Use those Markdown markers in the editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-29"
            },
            {
              "name": "Horizontal rule",
              "what": "Draws a dividing line.",
              "how": "Put ---, *** or ___ on its own line.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-30"
            },
            {
              "name": "Open a link from the preview",
              "what": "Opens http and https links in the default browser. Other link targets do nothing.",
              "how": "Click a link in the preview pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-31"
            },
            {
              "name": "Preview length limit",
              "what": "The preview renders at most 300 lines or 40,000 characters. A banner says the preview is shortened. The editor still shows the full note.",
              "how": "Open a long note with the preview on.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-32"
            },
            {
              "name": "Resize the preview",
              "what": "Changes the width of the editor pane and the preview pane.",
              "how": "Drag the divider between the editor and the preview.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-33"
            }
          ]
        },
        {
          "name": "Search and tags",
          "anchor": "group-search-and-tags",
          "items": [
            {
              "name": "Search as you type",
              "what": "Matches the note title and the full note text. Results show a title and a short snippet. Up to 200 notes show.",
              "how": "Type in the Search notes box in the sidebar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-34"
            },
            {
              "name": "Search by tag",
              "what": "Shows only notes that contain the tag when the search starts with #.",
              "how": "Type #tag in the Search notes box, or click a tag under TAGS.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-35"
            },
            {
              "name": "Open a search result",
              "what": "Opens the note and clears the search box.",
              "how": "Double-click a result, or select it and press Enter.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-36"
            },
            {
              "name": "Go from the search box to the results",
              "what": "Moves focus to the first result.",
              "how": "Press Down in the search box while results show.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-37"
            },
            {
              "name": "Clear search",
              "what": "Empties the search box and shows the notes list again.",
              "how": "Press Esc in the search box or in the results list, or click Clear search when no notes match.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-38"
            },
            {
              "name": "Tags in note text",
              "what": "Finds #tags in the note text. A tag starts with a letter and has 2 to 32 letters, digits, underscores or hyphens. Tags inside code blocks and in # heading lines are ignored. Tags are not links.",
              "how": "Type #tag in a note. The tag shows under TAGS in lowercase.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-39"
            }
          ]
        },
        {
          "name": "Folder actions",
          "anchor": "group-folder-actions",
          "items": [
            {
              "name": "Open folder",
              "what": "Sets the folder for new notes and imports.",
              "how": "Right-click a folder row and choose Open, or click the folder row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-40"
            },
            {
              "name": "New note in this folder",
              "what": "Asks for a name and makes a note inside that folder.",
              "how": "Right-click a folder or note and choose New note in this folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-41"
            },
            {
              "name": "New folder inside",
              "what": "Makes a subfolder inside the folder you right-clicked.",
              "how": "Right-click a folder and choose New folder inside. Right-click a note and choose New folder here to use the note folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-42"
            },
            {
              "name": "Rename folder",
              "what": "Asks for a new name and renames the folder on disk. Pinned entries, the new-note folder and the open note follow it.",
              "how": "Right-click the folder and choose Rename folder....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-43"
            },
            {
              "name": "Delete folder",
              "what": "Asks for confirmation and shows how many notes are in the folder. Deletes the folder and its notes. The Undo bar shows for 12 seconds.",
              "how": "Right-click the folder and choose Delete folder....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-44"
            },
            {
              "name": "Export notes in a folder",
              "what": "Asks for a destination folder and saves every note in the folder and its subfolders there as .md files. A name that already exists gets a number suffix. An empty folder shows a message.",
              "how": "Right-click the folder and choose Export notes in this folder....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-45"
            },
            {
              "name": "Copy folder path",
              "what": "Copies the full folder path to the clipboard.",
              "how": "Right-click the folder and choose Copy folder path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-46"
            },
            {
              "name": "Show folder in Explorer",
              "what": "Opens Windows Explorer at the folder.",
              "how": "Right-click the folder and choose Show folder in Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-47"
            }
          ]
        },
        {
          "name": "Note context menu",
          "anchor": "group-note-context-menu",
          "items": [
            {
              "name": "Open note from the menu",
              "what": "Opens the note without changing the sidebar selection.",
              "how": "Right-click the note and choose Open.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-48"
            },
            {
              "name": "Rename note from the menu",
              "what": "Renames a note that you right-clicked, even when it is not open.",
              "how": "Right-click the note and choose Rename....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-49"
            },
            {
              "name": "Export note from the menu",
              "what": "Saves a copy of that note as .md or .txt where you pick.",
              "how": "Right-click the note and choose Export....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-50"
            },
            {
              "name": "Copy note path",
              "what": "Copies the full file path of the note to the clipboard.",
              "how": "Right-click the note and choose Copy path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-51"
            },
            {
              "name": "Show note in Explorer",
              "what": "Opens Windows Explorer with the note file selected.",
              "how": "Right-click the note and choose Show in Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-52"
            },
            {
              "name": "Note details",
              "what": "Shows a window with title, folder, file path, size in bytes, changed date, word count and tags.",
              "how": "Right-click the note and choose Details....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-53"
            }
          ]
        },
        {
          "name": "Delete and undo",
          "anchor": "group-delete-and-undo",
          "items": [
            {
              "name": "Delete note",
              "what": "Asks for confirmation and deletes the note. nvll Notes keeps it in a temporary undo folder for 12 seconds so Undo can put it back. If you do not undo, the note is removed when the undo bar ends or at the next start. The tooltip says Move note to the Recycle Bin, but the note does not go to the Windows Recycle Bin.",
              "how": "Click Delete on an open note, or right-click a note and choose Delete....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-54"
            },
            {
              "name": "Delete folder and its notes",
              "what": "Asks for confirmation and deletes the folder and all notes in it. The same 12-second Undo applies.",
              "how": "Right-click a folder and choose Delete folder....",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-55"
            },
            {
              "name": "Undo a delete",
              "what": "Puts the last deleted note or folder back where it was. If a file with that name exists now, the restored item gets a number suffix. Only the most recent delete can be undone.",
              "how": "Click Undo in the bar at the bottom of the window within 12 seconds.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-56"
            },
            {
              "name": "Delete confirmation dialog",
              "what": "A themed dialog with the item name and Delete and Cancel buttons.",
              "how": "Click Delete or choose Delete.... Enter confirms and Esc cancels.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-57"
            }
          ]
        },
        {
          "name": "Import, export and history",
          "anchor": "group-import-export-and-history",
          "items": [
            {
              "name": "Import notes",
              "what": "Copies the .md and .txt files you pick into the current folder as .md files. Other file types are skipped. The app opens the most recently changed note.",
              "how": "Click Import and pick one or more files.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-58"
            },
            {
              "name": "Export the open note",
              "what": "Saves a copy of the open note as .md or .txt where you pick.",
              "how": "Click Export and pick a file name and type.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-59"
            },
            {
              "name": "Version history",
              "what": "Keeps up to 20 older saved copies of each note. The History menu lists up to 10 copies by date and time. Pick a time to restore that text. The current text is saved as a version first. History follows the note when you rename it.",
              "how": "Open the note and click History, then pick a time. If the note has no older copy, the menu says No older versions yet.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-60"
            }
          ]
        },
        {
          "name": "Quick capture",
          "anchor": "group-quick-capture",
          "items": [
            {
              "name": "Open Quick capture",
              "what": "Opens a small window to write a note without leaving the app you are in. The Ctrl+Alt+N hotkey works while nvll Notes is open. If another app uses that hotkey, the status bar says so; the Quick capture button still works.",
              "how": "Press Ctrl+Alt+N from any app, or click Quick capture.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-61"
            },
            {
              "name": "Save a quick note",
              "what": "Saves the text as a note in the Inbox folder with the title Quick and the date and time. The note opens in the main window and shows in the sidebar.",
              "how": "Type in Quick capture, then click Save or press Ctrl+Enter.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-62"
            },
            {
              "name": "Empty quick note",
              "what": "Closes the Quick capture window without making a note when the text is empty or only spaces.",
              "how": "Click Save or press Ctrl+Enter with an empty box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-63"
            },
            {
              "name": "Close Quick capture",
              "what": "Closes the window and throws away the typed text.",
              "how": "Press Esc, click Cancel, or click the close button.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-64"
            },
            {
              "name": "Move the Quick capture window",
              "what": "Moves the small window on the screen.",
              "how": "Drag its header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-65"
            }
          ]
        },
        {
          "name": "Note graph",
          "anchor": "group-note-graph",
          "items": [
            {
              "name": "Open the graph view",
              "what": "Shows a graph of all notes in the notes folder. Each note is a node; each local note link is a grey line. The graph opens in place of the editor and preview.",
              "how": "Click Graph in the toolbar, or press Ctrl+G.",
              "setting": "state.json (no graph positions are saved)",
              "status": "",
              "note": "",
              "anchor": "fn-notes-66"
            },
            {
              "name": "Note links in the graph",
              "what": "Edges come only from the existing Markdown link syntax [text](target). A local target must end in .md and resolve to an existing note in the notes folder. Relative paths resolve from the source note folder first, then from the notes root. A leading slash is root-relative, and URL-encoded paths such as My%20Note.md work. http, https, mailto, #anchor links, non-.md targets and missing notes are ignored. Links inside code blocks and inline code are ignored. Self-links and repeated links between the same pair make one line or none.",
              "how": "Write a normal Markdown link in a note, for example [Planning](Planning.md), [Ideas](sub/Ideas.md) or [Team](/Team.md), save the note, then open Graph.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-67"
            },
            {
              "name": "Drag a graph node",
              "what": "Moves one note node on the graph plane. Dragging a node does not open the note. The position stays until the graph is closed or reopened.",
              "how": "Drag a node with the left mouse button.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-68"
            },
            {
              "name": "Zoom and pan the graph",
              "what": "Changes the size and position of the graph plane. Zoom is kept between 25% and 250%. The graph status shows the current zoom percentage.",
              "how": "Use the mouse wheel over the graph, click Zoom in or Zoom out, drag empty space with the left mouse button to pan, or click Fit to bring every node back into view.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-69"
            },
            {
              "name": "Open a note from the graph",
              "what": "Opens the clicked node note in the editor and closes the graph. The note title, preview and sidebar selection update as usual.",
              "how": "Click a node. Press Esc or click Close to leave the graph without opening another note.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-70"
            },
            {
              "name": "Graph selection and colours",
              "what": "The open note starts selected with a dark purple outline and purple lines to its linked notes. Nodes are near-black and grey; purple marks only selection or focus.",
              "how": "Click a node or open the graph while a note is open.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-71"
            },
            {
              "name": "Graph status and controls",
              "what": "The graph header shows the number of notes, the number of links and the zoom percentage. Zoom in, Zoom out, Fit and Close controls sit beside it.",
              "how": "Look at the graph header, or use the toolbar buttons above the graph.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-72"
            },
            {
              "name": "Close the graph view",
              "what": "Returns to the open note in the editor. If no note is open, the empty state appears.",
              "how": "Click Close, press Esc or Ctrl+G.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-73"
            }
          ]
        },
        {
          "name": "Window and appearance",
          "anchor": "group-window-and-appearance",
          "items": [
            {
              "name": "Window controls",
              "what": "Moves, minimizes, maximizes, restores and closes the window. The window is resizable, with a minimum size of 960 by 600.",
              "how": "Drag the title bar. Double-click the title bar to maximize or restore. Use the Minimize, Maximize and Close buttons at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-74"
            },
            {
              "name": "Follow the Windows theme",
              "what": "nvll Notes follows the Windows app theme and switches between the dark and light nvll colours when Windows changes. There is no theme button in the app.",
              "how": "Change Choose your app mode in Windows Settings, Personalization, Colors.",
              "setting": "Windows app mode",
              "status": "",
              "note": "",
              "anchor": "fn-notes-75"
            },
            {
              "name": "Remember window and session",
              "what": "Saves the window position, size and maximized state, the last open note, the last folder for new notes, the preview state, the sidebar width and the pinned list. Restores them at the next start.",
              "how": "Use the app normally and close it.",
              "setting": "state.json Window, LastNote, LastFolder, PreviewVisible, SidebarWidth, Pinned",
              "status": "",
              "note": "",
              "anchor": "fn-notes-76"
            },
            {
              "name": "Title bar note label",
              "what": "Shows the title of the open note in the title bar. The window title also includes the note title.",
              "how": "Open a note.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-77"
            },
            {
              "name": "Status bar",
              "what": "Shows the word count for the open note, the folder for new notes, status messages such as Renamed or Saved, and the app version line.",
              "how": "Bottom of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-78"
            }
          ]
        },
        {
          "name": "Files and data",
          "anchor": "group-files-and-data",
          "items": [
            {
              "name": "Notes folder",
              "what": "Notes are plain UTF-8 .md files in %LOCALAPPDATA%\\nvll\\notes. Folders in the sidebar are subfolders on disk. The .app folder inside holds state.json, history and notes.log and is not listed as notes.",
              "how": "Open the notes folder in Explorer from any note or folder context menu.",
              "setting": "NVLL_NOTES_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-notes-79"
            },
            {
              "name": "Change the data folder",
              "what": "Sets another folder as the notes folder. Use it before you start the app.",
              "how": "Set the environment variable NVLL_NOTES_DATA_DIR to a folder path, then start nvll Notes.",
              "setting": "NVLL_NOTES_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-notes-80"
            },
            {
              "name": "Safe file writes",
              "what": "Each save writes a temporary file and then replaces the note file. A failed save shows Not saved in the header and the reason in a tooltip.",
              "how": "Automatic on every save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-81"
            },
            {
              "name": "Version history folder",
              "what": "Older copies live in %LOCALAPPDATA%\\nvll\\notes\\.app\\history. Each note has its own subfolder and keeps up to 20 copies.",
              "how": "Automatic on every save that changes the text.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-82"
            },
            {
              "name": "Log file",
              "what": "Writes errors and status messages to %LOCALAPPDATA%\\nvll\\notes\\.app\\notes.log.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-83"
            }
          ]
        },
        {
          "name": "Keyboard shortcuts",
          "anchor": "group-keyboard-shortcuts",
          "items": [
            {
              "name": "New note",
              "what": "Makes a note in the current folder.",
              "how": "Ctrl+N",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-84"
            },
            {
              "name": "New folder",
              "what": "Makes a folder inside the current folder.",
              "how": "Ctrl+Shift+N",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-85"
            },
            {
              "name": "Rename the open note",
              "what": "Asks for a new note name.",
              "how": "F2, when focus is not in a text box",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-86"
            },
            {
              "name": "Pin or unpin the open note",
              "what": "Toggles the pinned state of the open note.",
              "how": "Ctrl+P",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-87"
            },
            {
              "name": "Save now",
              "what": "Saves the open note at once.",
              "how": "Ctrl+S",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-88"
            },
            {
              "name": "Focus the search box",
              "what": "Moves focus to the search box and selects its text.",
              "how": "Ctrl+F",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-89"
            },
            {
              "name": "Show or hide the preview",
              "what": "Toggles the Markdown preview pane.",
              "how": "Ctrl+E",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-90"
            },
            {
              "name": "Undo in the editor",
              "what": "Steps back one change in the editor text.",
              "how": "Ctrl+Z while the editor has focus",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-91"
            },
            {
              "name": "Redo in the editor",
              "what": "Steps forward one change in the editor text.",
              "how": "Ctrl+Shift+Z while the editor has focus",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-92"
            },
            {
              "name": "Open Quick capture from any app",
              "what": "Opens the Quick capture window.",
              "how": "Ctrl+Alt+N",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-93"
            },
            {
              "name": "Save a quick note",
              "what": "Saves the text in Quick capture.",
              "how": "Ctrl+Enter in Quick capture",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-94"
            },
            {
              "name": "Clear search or close a small window",
              "what": "Clears the search, cancels a prompt or confirmation, or closes Quick capture, details or history.",
              "how": "Esc",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-95"
            },
            {
              "name": "Open the selected search result",
              "what": "Opens the note in the search results.",
              "how": "Enter in the search results list, or Down in the search box and then Enter",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-notes-96"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.2.8",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.7",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "Deleted notes and folders move to one shared trash with restore. This build also records open, save and restore events, runs local hooks, and writes local crash notes.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.6",
          "title": "Open a note sent from Files.",
          "summary": "nvll Notes accepts a .md or .txt file from the command line or from the Files Send to menu. A note already in the vault opens; another file is imported and then opened.",
          "points": [
            "Send to from Files",
            "Import and open",
            "Open from nvll Search"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.5",
          "title": "Export the vault and lock a note.",
          "summary": "One button saves the whole vault as a ZIP of Markdown files with folders kept. Notes can be locked with a vault password and ask for it before opening.",
          "points": [
            "Export vault ZIP",
            "Password-locked notes",
            "Stays locked after restart"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.4",
          "title": "See how notes link.",
          "summary": "Graph view shows notes as nodes and their existing Markdown links as lines. Drag, zoom and click a note to open it.",
          "points": [
            "Graph view",
            "Existing links",
            "Drag, zoom, open"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.3",
          "title": "Version 1.2.3.",
          "summary": "A new Windows x64 build with shared shelf fixes and themed dialogs."
        },
        {
          "date": "2026-12-12",
          "version": "1.2.0",
          "title": "Shared shelf look.",
          "summary": "Notes gets the shared nvll palette, right-click menus and themed dialogs.",
          "points": [
            "Shared palette",
            "Right-click menus"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "Plain Markdown notes with live preview, folders, tags, pinning, search, quick capture and history.",
          "points": [
            "Plain Markdown",
            "Live preview",
            "Folders and tags"
          ]
        }
      ],
      "notIncluded": [
        "Move note to the Recycle Bin: the Delete button tooltip says this, but the app does not use the Windows Recycle Bin. NoteStore.Delete with SHFileOperation exists in the code and is never called; Delete moves the note to a temporary holding folder for a 12-second Undo instead."
      ]
    },
    {
      "id": "editor",
      "name": "nvll Editor",
      "shortDescription": "Code and text editor with a file tree, tabs, find and replace, project-wide search with a diff preview, build, run and test task buttons, syntax highlighting and a PowerShell terminal.",
      "version": "1.2.7",
      "size": "66.4 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "editor.html",
      "guide": {
        "firstStart": [
          "Install nvll Editor from nvll Launcher, or unzip the download and run nvll-editor.exe.",
          "The editor opens with no file. The toolbar is at the top, the EXPLORER sidebar is on the left and the status bar is at the bottom.",
          "Click Open file to pick a file, or Open folder to load a folder into the explorer.",
          "The colours follow the Windows light or dark setting. There is no theme switch in the app.",
          "On first start the editor adds Open with nvll Editor to Windows for 20 text file types. It does not change your default apps."
        ],
        "basicJob": {
          "title": "Open a folder, edit a file and save it",
          "steps": [
            "Click Open folder in the toolbar. Pick the folder that holds your files.",
            "Click a folder in the EXPLORER pane to open it, then click a file to open it in a tab.",
            "Type in the editor to change the file. A dot appears on the tab and a star appears in the window title.",
            "Press Ctrl+S, or click Save, to write the file. The dot and star go away.",
            "Click the × on the tab to close it, or press Ctrl+W."
          ]
        },
        "tasks": [
          {
            "title": "Find and replace text",
            "steps": [
              "Press Ctrl+F, or Ctrl+H to start in the Replace box.",
              "Type the word you want in the Find box. Matches are marked in the file and the count shows at the right.",
              "Use Next and Previous, or Enter and Shift+Enter in the Find box, to move between matches.",
              "Tick Match case for an exact-case search. Type in the Find box again to refresh the results.",
              "Type the new text in the second box. Click Replace to change the selected match, or Replace all to change every match.",
              "Press Esc or click × to close the find panel."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Jump to a line",
            "steps": [
              "Press Ctrl+G, or click Go to line in the toolbar.",
              "Type the line number and press Enter.",
              "The editor selects that line."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Use the command palette",
            "steps": [
              "Press Ctrl+Shift+P, or click Palette in the toolbar.",
              "Type part of a command name or hint to filter the list.",
              "Use the Up and Down arrow keys to pick a command.",
              "Press Enter, or double-click the command, to run it. Press Esc to close the palette."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Run a command in the terminal",
            "steps": [
              "Press Ctrl+` (the key left of 1), or click Terminal in the toolbar.",
              "PowerShell opens in the folder you have open. Type a command and press Enter.",
              "Paste text with Ctrl+Shift+V or Shift+Insert.",
              "Click Clear to empty the pane, or Restart for a fresh PowerShell in the same folder.",
              "Press Ctrl+` again, or click × in the terminal header, to hide the pane. The shell keeps running."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Change text size or turn on word wrap",
            "steps": [
              "Click A+ or A- in the toolbar to make the editor text larger or smaller. The range is 9 to 26 pt.",
              "Press Alt+Z, or click Wrap, to wrap long lines.",
              "While word wrap is on, line numbers and syntax colours are hidden.",
              "Both settings are kept for the next start."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Open a file from Windows Explorer with nvll Editor",
            "steps": [
              "Right-click a text file in Windows Explorer.",
              "Choose Open with nvll Editor. The editor opens with that file in a tab.",
              "To remove these entries, run nvll-editor.exe --unregister.",
              "To write the entries again, run nvll-editor.exe --register."
            ],
            "anchor": "task-6"
          },
          {
            "title": "Save build, run and test commands for a project",
            "steps": [
              "Open a project folder, or any file inside it.",
              "Click Tasks in the toolbar.",
              "Type a Build command, a Run command and a Test command, then click Save tasks. Commands are saved per project folder in state.json.",
              "Click Build, Run or Test. The bottom terminal opens in the project folder and runs that command.",
              "If a command is empty, the Tasks dialog opens so you can fill it in."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Find and replace across the whole project",
            "steps": [
              "Click Project search in the toolbar, or press Ctrl+Shift+F.",
              "Type the text in the first box. The result list shows each file and line, and the preview shows a diff with - old lines and + new lines.",
              "Type the new text in the second box. The diff updates. Nothing is written yet.",
              "Click Apply replace to write every match in all listed text files at once.",
              "Hidden folders, bin, obj, .git and binary or very large files are skipped. If an open file has unsaved edits in a file that will change, save or close it first; Apply replace stops instead of overwriting it."
            ],
            "anchor": "task-8"
          }
        ]
      },
      "groups": [
        {
          "name": "Files and folders",
          "anchor": "group-files-and-folders",
          "items": [
            {
              "name": "New file",
              "what": "Opens a blank tab named Untitled-1, Untitled-2 and so on. A new file has no path until you save it.",
              "how": "Ctrl+N, the New file toolbar button, or Palette → New file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-1"
            },
            {
              "name": "Open file",
              "what": "Shows the file picker. You can pick several files at once. If a file is already open, its tab is selected instead of opening a second copy. If no folder is open, the file's folder becomes the explorer root.",
              "how": "Ctrl+O, the Open file toolbar button, the Open file button in the empty editor, Palette → Open file…, or pass a file path on the command line.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-2"
            },
            {
              "name": "Open folder",
              "what": "Shows the folder picker and loads the folder into the EXPLORER sidebar. The folder path shows in the title bar and the terminal starts there.",
              "how": "The Open folder toolbar button, the Open folder button in the empty editor or in an empty explorer, or Palette → Open folder….",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-3"
            },
            {
              "name": "Save",
              "what": "Writes the active tab to its file as UTF-8 without a byte order mark. A new untitled tab asks for a file name first. A large-file preview is read only and cannot be saved.",
              "how": "Ctrl+S, the Save toolbar button, a tab right-click → Save, or Palette → Save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-4"
            },
            {
              "name": "Save as",
              "what": "Asks for a new file name and path, then saves the active tab there. The tab name and syntax highlighting update to the new file. Disabled for a large-file preview.",
              "how": "Ctrl+Shift+S, a tab right-click → Save as…, or Palette → Save as….",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-5"
            },
            {
              "name": "Save all",
              "what": "Saves every changed tab that has a file path. If the active tab is a new untitled file, it asks for a path first. Other untitled tabs are not saved.",
              "how": "The Save all toolbar button or Palette → Save all.",
              "setting": "",
              "status": "",
              "note": "The toolbar tooltip says Ctrl+Shift+S, but that key opens Save as. Save all has no working keyboard shortcut.",
              "anchor": "fn-editor-6"
            },
            {
              "name": "Recent files",
              "what": "Shows a menu of up to 10 files that were opened or saved recently and still exist on disk. Pick a file to open it. Clear recent files empties the list.",
              "how": "The Recent toolbar button → a file name, or Recent → Clear recent files.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-7"
            },
            {
              "name": "Large file preview",
              "what": "Files larger than 1,500,000 bytes open as a read-only preview with only the first 200,000 characters and no syntax highlighting. The tab name ends with (preview).",
              "how": "Automatic when you open a file larger than 1,500,000 bytes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-8"
            },
            {
              "name": "Unsaved changes prompt",
              "what": "Asks Yes, No or Cancel before a changed tab closes or the window closes. Cancel keeps the tab open. Yes saves first when the file has a path, or asks for one.",
              "how": "Automatic when you close a changed tab or exit the editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-9"
            },
            {
              "name": "Text encoding and line endings",
              "what": "The editor reads text files and detects a byte order mark. It saves as UTF-8 without a byte order mark. New lines use Windows line endings. There is no encoding or line-ending selector.",
              "how": "Automatic on open and save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-10"
            }
          ]
        },
        {
          "name": "Tabs",
          "anchor": "group-tabs",
          "items": [
            {
              "name": "Switch tabs",
              "what": "Makes another open tab active.",
              "how": "Click the tab title, press Ctrl+Tab for the next tab, or press Ctrl+Shift+Tab for the previous tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-11"
            },
            {
              "name": "Close tab",
              "what": "Closes the tab. If it has unsaved changes, the editor asks first.",
              "how": "The × on the tab, Ctrl+W, a tab right-click → Close, or Palette → Close tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-12"
            },
            {
              "name": "Close other tabs",
              "what": "Closes every tab except the one you right-click. Stops if you cancel a save prompt.",
              "how": "A tab right-click → Close others, or Palette → Close other tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-13"
            },
            {
              "name": "Close all tabs",
              "what": "Closes every open tab. Stops if you cancel a save prompt.",
              "how": "A tab right-click → Close all, or Palette → Close all tabs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-14"
            },
            {
              "name": "Unsaved marker",
              "what": "A dot (•) after the tab name and a star (*) after the name in the window title mark a tab with unsaved edits.",
              "how": "Shown automatically.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-15"
            },
            {
              "name": "Copy path",
              "what": "Copies the tab's full file path to the clipboard. The item is disabled until the file has a path.",
              "how": "A tab right-click → Copy path, or Palette → Copy path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-16"
            },
            {
              "name": "Reveal in Explorer",
              "what": "Opens Windows Explorer with the file selected. The item is disabled when the file has no path on disk yet.",
              "how": "A tab right-click → Reveal in Explorer, or Palette → Reveal in Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-17"
            },
            {
              "name": "Tab path tooltip",
              "what": "Shows the full path of a tab, or 'Unsaved file' for a new tab.",
              "how": "Hover the tab title.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-18"
            }
          ]
        },
        {
          "name": "Editing",
          "anchor": "group-editing",
          "items": [
            {
              "name": "Undo",
              "what": "Undoes the last text change.",
              "how": "Ctrl+Z or a text right-click → Undo.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-19"
            },
            {
              "name": "Redo",
              "what": "Repeats the last undone text change.",
              "how": "Ctrl+Shift+Z or a text right-click → Redo.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-20"
            },
            {
              "name": "Cut",
              "what": "Cuts the selected text to the clipboard. Disabled when no text is selected.",
              "how": "Ctrl+X or a text right-click → Cut.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-21"
            },
            {
              "name": "Copy",
              "what": "Copies the selected text to the clipboard. Disabled when no text is selected.",
              "how": "Ctrl+C or a text right-click → Copy.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-22"
            },
            {
              "name": "Paste",
              "what": "Pastes clipboard text at the cursor. Disabled when the clipboard has no text.",
              "how": "Ctrl+V or a text right-click → Paste.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-23"
            },
            {
              "name": "Select all",
              "what": "Selects all text in the active tab. Disabled when the tab is empty.",
              "how": "Ctrl+A or a text right-click → Select all.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-24"
            },
            {
              "name": "Auto-indent on Enter",
              "what": "Enter keeps the leading spaces of the current line. It adds four more spaces after a line that ends in {, : or [.",
              "how": "Press Enter in the editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-25"
            },
            {
              "name": "Tab key inserts spaces",
              "what": "The Tab key inserts four spaces at the cursor. If text is selected, the four spaces replace it.",
              "how": "Press Tab in the editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-26"
            }
          ]
        },
        {
          "name": "Find and replace",
          "anchor": "group-find-and-replace",
          "items": [
            {
              "name": "Find in file",
              "what": "Opens the find panel under the tabs and marks every match in the active file. The search runs as you type. The count shows the current match and the total, up to 1000 matches.",
              "how": "Ctrl+F, the Find toolbar button, a text right-click → Find…, or Palette → Find.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-27"
            },
            {
              "name": "Next and previous match",
              "what": "Moves to the next or previous match and selects it.",
              "how": "The Next and Previous buttons, Enter or Shift+Enter in the Find box, or F3 and Shift+F3.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-28"
            },
            {
              "name": "Match case",
              "what": "Makes the search case sensitive.",
              "how": "Tick Match case in the find panel.",
              "setting": "Match case",
              "status": "",
              "note": "The checkbox is read when the search runs. Changing it alone does not refresh the results; type in the Find box or run Find again.",
              "anchor": "fn-editor-29"
            },
            {
              "name": "Replace current match",
              "what": "Replaces the selected current match with the text in the second box, then moves to the next match.",
              "how": "Type the new text in the box under Find, then click Replace.",
              "setting": "",
              "status": "",
              "note": "Does nothing if the current match is not the selected text. Disabled for a large-file preview.",
              "anchor": "fn-editor-30"
            },
            {
              "name": "Replace all",
              "what": "Replaces every match in the active file and reports the count in the status bar.",
              "how": "Type the new text in the second box and click Replace all.",
              "setting": "",
              "status": "",
              "note": "Does nothing on a large-file preview.",
              "anchor": "fn-editor-31"
            },
            {
              "name": "Close find",
              "what": "Closes the find panel and clears the match marks.",
              "how": "The × button in the find panel, Esc in the Find box, or Esc while the find panel is visible.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-32"
            }
          ]
        },
        {
          "name": "Explorer",
          "anchor": "group-explorer",
          "items": [
            {
              "name": "File tree",
              "what": "Shows the open folder with folders first and then files. Each file has a small extension label. Click a folder to open or close it; click a file to open it in a tab. Folders deeper than 14 levels are not shown.",
              "how": "Click an item in the EXPLORER sidebar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-33"
            },
            {
              "name": "Current file highlight",
              "what": "Highlights the row of the active file in the tree when the file is visible.",
              "how": "Shown automatically.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-34"
            },
            {
              "name": "Refresh explorer",
              "what": "Reads the open folder from disk again.",
              "how": "The refresh icon in the EXPLORER header or Palette → Refresh explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-35"
            },
            {
              "name": "Show or hide explorer",
              "what": "Hides or shows the EXPLORER sidebar.",
              "how": "Palette → Toggle explorer.",
              "setting": "SidebarVisible (saved in state.json)",
              "status": "",
              "note": "",
              "anchor": "fn-editor-36"
            },
            {
              "name": "Resize explorer",
              "what": "Changes the width of the EXPLORER sidebar. The width is kept for the next start.",
              "how": "Drag the thin divider between the explorer and the editor.",
              "setting": "SidebarWidth (saved in state.json)",
              "status": "",
              "note": "",
              "anchor": "fn-editor-37"
            },
            {
              "name": "Hidden and skipped items",
              "what": "Hidden files and folders do not show in the tree. Folders named .git, .vs, bin, obj, node_modules, packages and .freebuff are skipped.",
              "how": "Automatic when the tree is built.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-38"
            },
            {
              "name": "No folder state",
              "what": "When no folder is open, the explorer shows 'No folder open.' and an Open folder button.",
              "how": "Shown automatically.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-39"
            }
          ]
        },
        {
          "name": "Terminal",
          "anchor": "group-terminal",
          "items": [
            {
              "name": "Show or hide terminal",
              "what": "Opens a PowerShell terminal pane below the editor, or hides it. The shell keeps running while the pane is hidden.",
              "how": "Ctrl+` (the key left of 1), the Terminal toolbar button, Palette → Toggle terminal, or the × button in the terminal header to hide.",
              "setting": "TerminalVisible (saved in state.json)",
              "status": "",
              "note": "",
              "anchor": "fn-editor-40"
            },
            {
              "name": "PowerShell shell",
              "what": "Runs Windows PowerShell (powershell.exe -NoLogo) in a real console. It starts in the open folder, else the active file's folder, else your user folder. The terminal header shows the folder.",
              "how": "Starts automatically the first time you show the terminal.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-41"
            },
            {
              "name": "Type in the terminal",
              "what": "Sends your typing to PowerShell. Enter, Backspace, Tab, Esc, the arrow keys, Home, End, Delete, Insert, F1 to F12 and Ctrl+A to Ctrl+Z are sent to the shell.",
              "how": "Click the terminal, then type.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-42"
            },
            {
              "name": "Paste into terminal",
              "what": "Pastes clipboard text into the shell.",
              "how": "Ctrl+Shift+V or Shift+Insert while the terminal has focus.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-43"
            },
            {
              "name": "Scroll terminal history",
              "what": "The terminal keeps 2000 lines of history. Scroll with the mouse wheel or PageUp and PageDown.",
              "how": "Mouse wheel or PageUp and PageDown over the terminal.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-44"
            },
            {
              "name": "Clear terminal",
              "what": "Clears the terminal screen. The shell keeps running.",
              "how": "The Clear button in the terminal header or Palette → Clear terminal.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-45"
            },
            {
              "name": "Restart terminal",
              "what": "Stops the current PowerShell and starts a new one in the same folder.",
              "how": "The Restart button in the terminal header or Palette → Restart terminal.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-46"
            },
            {
              "name": "Resize terminal",
              "what": "Changes the height of the terminal pane. The height is kept for the next start.",
              "how": "Drag the divider above the terminal.",
              "setting": "TerminalHeight (saved in state.json)",
              "status": "",
              "note": "",
              "anchor": "fn-editor-47"
            },
            {
              "name": "Process exit",
              "what": "When PowerShell exits, the pane shows [process exited] and the status bar shows 'terminal closed'. Restart starts a new shell.",
              "how": "Shown automatically.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-48"
            }
          ]
        },
        {
          "name": "Appearance",
          "anchor": "group-appearance",
          "items": [
            {
              "name": "Light and dark theme",
              "what": "nvll Editor follows the Windows app light or dark setting and changes when Windows changes. There is no theme switch in the app.",
              "how": "Windows Settings → Personalization → Colors → Choose your app mode.",
              "setting": "Windows app theme",
              "status": "",
              "note": "",
              "anchor": "fn-editor-49"
            },
            {
              "name": "Text size",
              "what": "Changes the editor text size from 9 to 26 pt. A+ makes the text larger and A- makes it smaller. The size is kept for the next start.",
              "how": "The A+ and A- toolbar buttons.",
              "setting": "FontSize (saved in state.json)",
              "status": "",
              "note": "",
              "anchor": "fn-editor-50"
            },
            {
              "name": "Word wrap",
              "what": "Wraps long lines to the width of the editor. While word wrap is on, line numbers and syntax colours are hidden. The setting is kept for the next start.",
              "how": "The Wrap toolbar button or Alt+Z.",
              "setting": "WordWrap (saved in state.json)",
              "status": "",
              "note": "",
              "anchor": "fn-editor-51"
            },
            {
              "name": "Line numbers and current line",
              "what": "The left gutter shows line numbers and the current line has a highlight. Both are hidden while word wrap is on.",
              "how": "Shown automatically while word wrap is off.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-52"
            },
            {
              "name": "Bracket matching",
              "what": "Highlights the opening and closing bracket around the cursor for (), [] and {}.",
              "how": "Put the cursor on or right after a bracket.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-53"
            },
            {
              "name": "Syntax highlighting",
              "what": "Colours keywords, strings, comments, numbers, types, tags, attributes and Markdown headings. The language comes from the file extension or name. Highlighting turns off for text over 1,500,000 characters and in a large-file preview.",
              "how": "Automatic when a file is opened or saved with a new name.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-54"
            },
            {
              "name": "Supported languages",
              "what": "Plain text, C#, JavaScript, TypeScript, Python, JSON, HTML, XML, CSS, Markdown, PowerShell, SQL, Shell, C, C++, Java, Go, Rust and YAML. Dockerfile and Makefile are treated as Shell. Examples of extensions: .cs, .js, .ts, .py, .json, .html, .xml, .xaml, .css, .md, .ps1, .sql, .sh, .c, .cpp, .java, .go, .rs and .yml.",
              "how": "Picked automatically from the file name.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-55"
            }
          ]
        },
        {
          "name": "Window and status bar",
          "anchor": "group-window-and-status-bar",
          "items": [
            {
              "name": "Window controls",
              "what": "Minimizes, maximizes or restores, and closes the window.",
              "how": "The title-bar buttons at the top right. Double-click the title strip to maximize or restore. Drag the title strip to move the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-56"
            },
            {
              "name": "Status bar",
              "what": "Shows the file path or name, a read-only preview or large-file note, the language, the cursor line and column, the selection length, the terminal state and the app version.",
              "how": "At the bottom of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-57"
            },
            {
              "name": "Short messages",
              "what": "Short notes such as 'Saved notes.txt.' or 'Folder opened.' appear in the status bar for about four seconds.",
              "how": "Shown automatically after an action.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-58"
            },
            {
              "name": "Folder label",
              "what": "The title bar shows the path of the open folder, or 'No folder'. Hover it to see the full path.",
              "how": "Shown automatically.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-59"
            }
          ]
        },
        {
          "name": "Saved state and data",
          "anchor": "group-saved-state-and-data",
          "items": [
            {
              "name": "Restore the last session",
              "what": "On the next start the editor reopens saved file tabs with their cursor positions, the active tab, the last folder, the window size and position, the explorer width and visibility, the terminal height and visibility, word wrap, text size and recent files. Untitled files and large-file previews are not restored.",
              "how": "Automatic on exit and start.",
              "setting": "Saved in state.json",
              "status": "",
              "note": "",
              "anchor": "fn-editor-60"
            },
            {
              "name": "Data folder",
              "what": "Settings and the log are stored in %LOCALAPPDATA%\\nvll\\editor as state.json and editor.log. Set the NVLL_EDITOR_DATA_DIR environment variable to use another folder.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-61"
            },
            {
              "name": "Error messages",
              "what": "A message box shows a short error text. The full details go to editor.log.",
              "how": "Shown automatically when an error occurs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-62"
            }
          ]
        },
        {
          "name": "Open with and command line",
          "anchor": "group-open-with-and-command-line",
          "items": [
            {
              "name": "Open with nvll Editor",
              "what": "Adds nvll Editor to the Windows Open with choices for 20 text types (.txt, .md, .markdown, .json, .py, .js, .ts, .cs, .css, .html, .xml, .yml, .yaml, .ini, .log, .nvl, .sh, .bat, .ps1, .csv) and adds 'Open with nvll Editor' to the right-click menu for files. It is per user and does not change any default app.",
              "how": "Done automatically when the editor starts.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-63"
            },
            {
              "name": "Register Open with entries",
              "what": "Writes the Open with entries again and exits without opening the window.",
              "how": "Run nvll-editor.exe --register.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-64"
            },
            {
              "name": "Remove Open with entries",
              "what": "Removes only the entries nvll Editor added and exits. Open with entries from other apps stay.",
              "how": "Run nvll-editor.exe --unregister.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-65"
            },
            {
              "name": "Open files from the command line",
              "what": "Opens one or more files in tabs when the editor starts.",
              "how": "Run nvll-editor.exe <file path> [more file paths].",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-editor-66"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.2.7",
          "title": "Shared pencil icon, tiny tab icons and window memory.",
          "summary": "nvll Editor shows the shared pencil glyph in tabs and the window title, reopens at its last size, position and monitor, and follows the built-in themes and accent hue.",
          "points": [
            "Shared Pencil icon and tab glyph",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.6",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.5",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.4",
          "title": "Project tasks and project-wide replace.",
          "summary": "Save Build, Run and Test commands per project and click them to run in the bottom terminal. Search all project files, preview the diff, then apply the replacement.",
          "points": [
            "Build / Run / Test buttons",
            "Project search",
            "Diff before writing"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.2.3",
          "title": "Version 1.2.3.",
          "summary": "A new Windows x64 build with the shared shelf look and menu fixes."
        },
        {
          "date": "2026-12-12",
          "version": "1.2.0",
          "title": "Shared shelf look.",
          "summary": "The editor gets the shared nvll palette, right-click menus and themed dialogs.",
          "points": [
            "Shared palette",
            "Right-click menus"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A file tree, tabs, find and replace, syntax highlighting, a command palette and a PowerShell terminal.",
          "points": [
            "File tree",
            "Syntax highlighting",
            "Command palette",
            "Terminal"
          ]
        }
      ],
      "notIncluded": []
    },
    {
      "id": "tasks",
      "name": "nvll Tasks",
      "shortDescription": "A plain-text task list with typed due dates, sectioned into Today, Upcoming and None, saved to tasks.txt.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "tasks.html",
      "guide": {
        "firstStart": [
          "Install nvll Tasks from the nvll Launcher shelf, or unpack the release ZIP and open nvll-tasks.exe.",
          "The window opens with a New task box at the top and an empty list below. The bottom-left status line reads Plain text file · 0 tasks.",
          "Tasks are stored as plain text in %LOCALAPPDATA%\\nvll\\tasks\\tasks.txt. The full path is shown at the bottom right of the window.",
          "The task box has focus at start. Type a task and press Enter, or click Add."
        ],
        "basicJob": {
          "title": "Add a task with a due date",
          "steps": [
            "Click the New task box and type “Pay rent tomorrow”. Press Enter, or click Add.",
            "nvll Tasks takes “tomorrow” out of the task text and uses it as the due date. The row shows “Pay rent” in the UPCOMING section with the label Tomorrow.",
            "Click the checkbox at the left of the row. The row becomes strikethrough, the checkbox stays ticked, and the status line counts it as done.",
            "Click Edit, or double-click the row, to change the text or due date. Click Save or press Enter to keep the change; click Cancel or press Esc to close without changing it.",
            "To remove a task, click Delete on its row. The task is removed and tasks.txt is saved at once."
          ]
        },
        "tasks": [
          {
            "title": "Reschedule or edit a task",
            "steps": [
              "Click Edit on the task row, or double-click the row.",
              "The Edit task window opens with Task and Due date boxes. The task text is selected.",
              "Change the text, the due date, or both. The Due date box accepts typed dates such as tomorrow, next friday or 2026-12-20.",
              "Click Save or press Enter. Click Cancel or press Esc to leave the task unchanged.",
              "If the task text itself contains a date, that date sets the due date and the Due date box is ignored."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Tick or untick a task",
            "steps": [
              "Click the checkbox at the left of the row.",
              "The task is saved at once. When ticked, the text gets a strikethrough and the status line updates the open and done counts.",
              "Click the checkbox again to mark it open."
            ],
            "anchor": "task-2"
          },
          {
            "title": "See what is due today and what is overdue",
            "steps": [
              "Look at the TODAY section. It holds tasks with a due date of today or earlier, and tasks with no date are under NONE.",
              "An open task with a due date earlier than today shows its due label in the warning colour, with the exact date in the tooltip.",
              "Tasks with a future date are in UPCOMING, sorted by date, then open before done, then text.",
              "Each section header shows its item count, for example TODAY · 2."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Use tasks.txt in another app or back it up",
            "steps": [
              "Open %LOCALAPPDATA%\\nvll\\tasks\\tasks.txt in any text editor. Each line is one task.",
              "An open task starts with [ ] and a finished task starts with [x], followed by the task text.",
              "A due date is written at the end as due:YYYY-MM-DD, for example [ ] Pay rent due:2026-12-17.",
              "Back up or copy the file to keep your tasks. The app reads tasks.txt when it starts; changes made outside the app show after you close and open nvll Tasks again."
            ],
            "anchor": "task-4"
          }
        ]
      },
      "groups": [
        {
          "name": "Add tasks",
          "anchor": "group-add-tasks",
          "items": [
            {
              "name": "New task box",
              "what": "Takes the text for a new task. A hint shows “Add a task… try “Pay rent tomorrow”” while the box is empty.",
              "how": "Click the New task box at the top of the window, or press Ctrl+N to focus it and select its text.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-1"
            },
            {
              "name": "Add a task",
              "what": "Adds the text as an open task, clears the box, saves tasks.txt and puts the cursor back in the task box. Empty text is ignored.",
              "how": "Type a task in the New task box and click Add.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-2"
            },
            {
              "name": "Add a task with Enter",
              "what": "Adds the task the same as the Add button.",
              "how": "Press Enter in the New task box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-3"
            },
            {
              "name": "Add a task with a typed date",
              "what": "Pulls a date out of the task text, uses it as the due date, and keeps the rest as the task title. The date can sit anywhere in the text after a space, and you can put “on” before it.",
              "how": "Type the date in the task, for example “Pay rent tomorrow” or “Dentist next friday”, then press Enter or click Add.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-4"
            },
            {
              "name": "Focus the task box",
              "what": "Moves focus to the New task box and selects any text in it.",
              "how": "Press Ctrl+N anywhere in the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-5"
            }
          ]
        },
        {
          "name": "Task list and sections",
          "anchor": "group-task-list-and-sections",
          "items": [
            {
              "name": "TODAY section",
              "what": "Shows tasks due today or earlier, including overdue tasks. Rows are sorted by due date, then open before done, then text.",
              "how": "Task list, TODAY section. Its header shows the count.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-6"
            },
            {
              "name": "UPCOMING section",
              "what": "Shows tasks due after today, sorted by due date, then open before done, then text.",
              "how": "Task list, UPCOMING section. Its header shows the count.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-7"
            },
            {
              "name": "NONE section",
              "what": "Shows tasks with no due date, in the order they were added. Its header shows the count.",
              "how": "Task list, NONE section.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-8"
            },
            {
              "name": "Empty section message",
              "what": "Shows “Nothing here.” in an empty TODAY or UPCOMING section, and “No tasks without a date.” in an empty NONE section.",
              "how": "Open the app when a section has no tasks.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-9"
            },
            {
              "name": "Empty list",
              "what": "Shows “No tasks yet.” and a short hint when tasks.txt has no tasks. The status line shows Plain text file · 0 tasks.",
              "how": "Start with no tasks, or delete every task.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-10"
            },
            {
              "name": "Task row",
              "what": "Shows a checkbox, the task text, the due label, an Edit button and a Delete button. Hovering highlights the row; a done task has strikethrough text in muted colour.",
              "how": "Each task in the list shows as one row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-11"
            },
            {
              "name": "Due label",
              "what": "Shows Today, Tomorrow, Yesterday, a short date such as Dec 20 for dates in the same year, or yyyy-mm-dd for other years. The tooltip shows the exact yyyy-mm-dd date. An open task in the past shows the label in the warning colour.",
              "how": "Task row, between the task text and the Edit button.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-12"
            },
            {
              "name": "Status line",
              "what": "Shows the plain-text note, the number of open tasks and the number of done tasks, for example Plain text file · 2 open · 1 done. It also shows save errors or other messages.",
              "how": "Bottom left of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-13"
            },
            {
              "name": "File path label",
              "what": "Shows the full path to tasks.txt and shows it as a tooltip when hovered.",
              "how": "Bottom right of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-14"
            }
          ]
        },
        {
          "name": "Edit, tick and delete tasks",
          "anchor": "group-edit-tick-and-delete-tasks",
          "items": [
            {
              "name": "Edit a task",
              "what": "Opens the Edit task window with Task and Due date boxes.",
              "how": "Click Edit on the task row, or double-click the task row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-15"
            },
            {
              "name": "Task text box",
              "what": "Holds the task title. A date typed here is pulled out as the due date when you save. A blank title shows “Enter a task.” and keeps the dialog open.",
              "how": "Edit task window, Task box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-16"
            },
            {
              "name": "Due date box",
              "what": "Holds the due date. It accepts typed dates such as tomorrow, next friday or 2026-12-20. Leave it empty for no due date. A date in the Task text box wins over this box.",
              "how": "Edit task window, Due date box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-17"
            },
            {
              "name": "Save an edit",
              "what": "Updates the task text and due date, saves tasks.txt and redraws the list.",
              "how": "Click Save or press Enter in the Edit task window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-18"
            },
            {
              "name": "Cancel an edit",
              "what": "Closes the Edit task window without changing the task.",
              "how": "Click Cancel or press Esc in the Edit task window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-19"
            },
            {
              "name": "Tick off a task",
              "what": "Marks the task done, draws a strikethrough, saves tasks.txt and redraws the list. Done tasks stay in their section.",
              "how": "Click the checkbox at the left of the task row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-20"
            },
            {
              "name": "Untick a task",
              "what": "Marks a done task open again, removes the strikethrough, saves and redraws.",
              "how": "Click the ticked checkbox at the left of the task row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-21"
            },
            {
              "name": "Delete a task",
              "what": "Removes the task from the list and saves tasks.txt at once. There is no confirmation dialog and no undo.",
              "how": "Click Delete on the task row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-22"
            }
          ]
        },
        {
          "name": "Typed dates",
          "anchor": "group-typed-dates",
          "items": [
            {
              "name": "Today, tomorrow and yesterday",
              "what": "Sets the due date to today, the next day or the previous day.",
              "how": "Type today, tomorrow or yesterday in the task, for example “Call Alex tomorrow”.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-23"
            },
            {
              "name": "Weekday names",
              "what": "Sets the next matching weekday. A bare weekday skips today when today is that weekday. “next” also moves to the same weekday next week; “this” keeps today when today is that weekday.",
              "how": "Type monday to sunday, optionally with this or next, for example “Gym next monday”.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-24"
            },
            {
              "name": "In N days or weeks",
              "what": "Adds N days or N weeks to today.",
              "how": "Type in 3 days or in 2 weeks, for example “Review in 2 weeks”.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-25"
            },
            {
              "name": "Next week",
              "what": "Sets the due date to 7 days from today.",
              "how": "Type next week in the task.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-26"
            },
            {
              "name": "ISO date",
              "what": "Sets a date from year, month and day.",
              "how": "Type a date like 2026-12-20 in the task or in the Due date box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-27"
            },
            {
              "name": "Slash date",
              "what": "Reads month/day with an optional year, for example 12/20 or 12/20/2026. A two-digit year gets 2000 added. With no year, a date already past rolls to next year.",
              "how": "Type the date with slashes in the task or in the Due date box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-28"
            },
            {
              "name": "Month name and day",
              "what": "Reads a month name and day, with optional ordinal endings and an optional year, for example Dec 20, December 20th or Dec 20, 2027. With no year, a date already past rolls to next year.",
              "how": "Type the date in the task or in the Due date box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-29"
            },
            {
              "name": "Day and month name",
              "what": "Reads a day and month name, with optional ordinal endings and an optional year, for example 20 Dec or 20th December 2027. With no year, a date already past rolls to next year.",
              "how": "Type the date in the task or in the Due date box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-30"
            },
            {
              "name": "Optional “on”",
              "what": "Lets you write “on” before the date without “on” becoming part of the task title.",
              "how": "Type a date such as “Call Alex on friday”.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-31"
            },
            {
              "name": "Date removed from task text",
              "what": "One date is taken out of the task text and becomes the due date. Extra spaces and leading separators are cleaned up. If no date matches, the whole input stays as the task text and the task has no due date.",
              "how": "Add a date to the task text and press Enter.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-32"
            }
          ]
        },
        {
          "name": "Plain text file and data",
          "anchor": "group-plain-text-file-and-data",
          "items": [
            {
              "name": "tasks.txt format",
              "what": "One task per line in UTF-8 text. An open task starts with [ ] and a finished task starts with [x] (or [X]). A due date is written at the end as due:YYYY-MM-DD. For example: [ ] Pay rent due:2026-12-17 or [x] Call Alex.",
              "how": "Open %LOCALAPPDATA%\\nvll\\tasks\\tasks.txt in any text editor.",
              "setting": "tasks.txt",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-33"
            },
            {
              "name": "Load tasks",
              "what": "Reads tasks.txt at start. Lines that do not match the checkbox format or have empty text are skipped. The app does not watch tasks.txt for changes while it is open.",
              "how": "Start nvll Tasks. To pick up outside edits, close and open the app again.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-34"
            },
            {
              "name": "Save tasks",
              "what": "Every add, edit, tick change and delete writes tasks.txt at once. It writes tasks.txt.tmp first and then replaces tasks.txt. A failed save shows “Could not save:” plus the reason in the status line.",
              "how": "Automatic after each change.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-35"
            },
            {
              "name": "Data folder",
              "what": "Holds tasks.txt and tasks.log. The default is %LOCALAPPDATA%\\nvll\\tasks.",
              "how": "Click the file path label tooltip to read the path, or open the folder in Explorer.",
              "setting": "NVLL_TASKS_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-36"
            },
            {
              "name": "Change the data folder",
              "what": "Sets another folder for tasks.txt and tasks.log. Set it before you start the app.",
              "how": "Set the environment variable NVLL_TASKS_DATA_DIR to a folder path, then start nvll Tasks.",
              "setting": "NVLL_TASKS_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-37"
            },
            {
              "name": "Log file",
              "what": "Writes errors and status messages to tasks.log in the data folder.",
              "how": "Automatic.",
              "setting": "tasks.log",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-38"
            }
          ]
        },
        {
          "name": "Window, theme and shortcuts",
          "anchor": "group-window-theme-and-shortcuts",
          "items": [
            {
              "name": "Window controls",
              "what": "Moves, minimizes, maximizes, restores and closes the window. The window is resizable, with a minimum size of 520 by 420.",
              "how": "Drag the title bar. Double-click the title bar to maximize or restore. Use the Minimize, Maximize and Close buttons at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-39"
            },
            {
              "name": "Dark theme",
              "what": "nvll Tasks always uses the dark nvll theme. It does not follow the Windows light or dark setting and has no theme button.",
              "how": "Built in; there is no setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-40"
            },
            {
              "name": "Focus task box shortcut",
              "what": "Puts the cursor in the New task box and selects its text.",
              "how": "Ctrl+N",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-41"
            },
            {
              "name": "Add task shortcut",
              "what": "Adds the task in the New task box.",
              "how": "Enter in the New task box",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-42"
            },
            {
              "name": "Save or cancel an edit",
              "what": "Save keeps the task change; Cancel closes the Edit task window without changing the task.",
              "how": "Enter to save, Esc to cancel in the Edit task window",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tasks-43"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A plain-text task list with due dates, grouped into Today, Upcoming and None. It saves to tasks.txt.",
          "points": [
            "Plain text",
            "Due dates",
            "Today and Upcoming"
          ]
        }
      ],
      "notIncluded": [
        "No reminders, notifications, repeating tasks, search, filters or task priority. Due date labels are the only grouping.",
        "There is no undo for Delete and no confirmation dialog.",
        "The app does not watch tasks.txt for changes while it is open; outside edits appear after a restart."
      ]
    },
    {
      "id": "video",
      "name": "nvll Video",
      "shortDescription": "A timeline video editor for Windows with video, audio and text tracks, masks, keyframes, an audio waveform under the timeline and H.264 MP4 export.",
      "version": "1.4.4",
      "size": "66.4 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "video.html",
      "guide": {
        "firstStart": [
          "Open nvll Video. A blank project named Untitled opens.",
          "If a banner says FFmpeg is missing, choose Get media tools. The app needs the media tools pack to read media and export video.",
          "Choose Import and pick a video, audio file or image. Each file is added to the media bin and to the timeline.",
          "Press Space to play the preview.",
          "Choose Save project to give the project a name. The project file ends in .nvll-video."
        ],
        "basicJob": {
          "title": "Cut a clip and export an MP4",
          "steps": [
            "Choose Import and pick a video file. The clip lands on the V1 track.",
            "Click the clip on the timeline to select it.",
            "Click the timeline at the point where you want to cut. The playhead moves there.",
            "Click Split, or press S. The clip is cut into two clips.",
            "Click the part you do not want and press Delete.",
            "Click Export. In the Export video window pick the resolution, frame rate and quality, then click Export.",
            "Wait for the status line to say the export is finished. The MP4 file is at the path in the FILE box."
          ]
        },
        "tasks": [
          {
            "title": "Add a title over the video",
            "steps": [
              "Move the playhead to the time where the text must start.",
              "Click + Text in the TRACKS area. The app adds a text clip to the active video track, or makes a new video track if needed.",
              "Type the text in the TEXT box in the CLIP panel.",
              "Set Size and Colour.",
              "In TEXT ANIMATION pick an In style and an Out style, then click Apply animation.",
              "Drag the ends of the text clip on the timeline to change how long it shows."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Put a picture or video over the main track",
            "steps": [
              "Click + Video to add an overlay track such as V2.",
              "Drag a file from the media bin onto V2 at the time you want, or drag a file from Explorer onto V2.",
              "Click the clip on V2 to select it.",
              "In the OVERLAY area change X, Y, Scale, Angle and Opacity.",
              "Drag the clip sideways on the timeline to move it in time."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Fade music in and out",
            "steps": [
              "Import an audio file. It goes on the A1 track.",
              "Click the audio clip to select it.",
              "In the AUDIO FADES area set In and Out, or drag the round fade handles at the top of the clip on the timeline.",
              "Set Volume if the music is too loud or too quiet.",
              "Press Space to hear the result in the preview."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Add a crossfade between two clips",
            "steps": [
              "Put two clips next to each other on V1 or A1.",
              "Click the second clip to select it.",
              "In TRANSITION IN pick Crossfade or Dissolve.",
              "Set the duration with the slider below the list.",
              "Press Space to check the overlap in the preview."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Export only part of the timeline",
            "steps": [
              "Move the playhead to the start of the part you want, then click Set in.",
              "Move the playhead to the end of the part you want, then click Set out.",
              "Click Export. The Export video window shows the export range.",
              "Click Export. Only the range between IN and OUT is written.",
              "Click Clear on the timeline header to export the full timeline again."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Recover an autosaved project",
            "steps": [
              "Start nvll Video. If an autosave is newer than the saved project, the app asks Open the autosave?",
              "Choose Yes to open it.",
              "Choose Save project to keep it under a file name.",
              "You can also click Recent and choose Open autosave… at any time."
            ],
            "anchor": "task-6"
          },
          {
            "title": "See the audio waveform under the timeline",
            "steps": [
              "Add an audio clip, or a video clip that has sound, to the timeline.",
              "Wait for the status next to Zoom to say Waveform ready.",
              "The WAVE strip under the tracks shows the mixed peak waveform of all sound at the same time scale as the clips. Muted tracks are left out; solo tracks show only themselves.",
              "Click the waveform strip to move the playhead to a sound, then press S or click Split to cut on the beat."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Save the current frame as a PNG",
            "steps": [
              "Put the playhead over a video or image clip. Wait for the preview frame to show.",
              "Press G. nvll Video encodes the current preview frame as a PNG named frame-YYYYMMDD-HHmmss.png.",
              "The file goes in the Files grabs folder: %LOCALAPPDATA%\\nvll\\files\\Grabs, or <portable root>\\data\\files\\Grabs in portable mode. nvll Files opens that folder with the new frame selected.",
              "The status line says Saved frame to Files: <file name>. If no frame is ready, it says there is no frame to grab."
            ],
            "anchor": "task-8"
          },
          {
            "title": "Read the waveform strip",
            "steps": [
              "The WAVE strip under the timeline shows a thin outlined envelope with a centre line. A steady tone shows as a narrow band, not a filled block.",
              "Quiet gaps break the outline, and louder parts of the sound make the outline taller.",
              "Click or drag on the strip to move the playhead, then split with S."
            ],
            "anchor": "task-9"
          }
        ]
      },
      "groups": [
        {
          "name": "Project",
          "anchor": "group-project",
          "items": [
            {
              "name": "Open project",
              "what": "Opens a saved .nvll-video or .json project. Asks to save changes first if the current project has unsaved edits. Warns when a media file in the project is missing.",
              "how": "Click Open project in the toolbar, or press Ctrl+O. Pick the file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-1"
            },
            {
              "name": "Save project",
              "what": "Saves the project as a .nvll-video JSON file. The first save asks for a name and folder. Later saves write to the same file. A dot after the name in the title strip means there are unsaved edits.",
              "how": "Click Save project in the toolbar, or press Ctrl+S.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-2"
            },
            {
              "name": "Save prompt on close",
              "what": "When the project has unsaved edits and you close the window, a dialog asks Save changes to this project? Yes saves, No closes without saving, Cancel stays open.",
              "how": "Click the close button, or close the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-3"
            },
            {
              "name": "Recent projects",
              "what": "Shows up to 10 recent project files. A missing file is marked (missing) and cannot be opened. Also offers Open autosave… when an autosave file exists.",
              "how": "Click Recent in the toolbar, then click a project name.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-4"
            },
            {
              "name": "Undo",
              "what": "Goes back one edit. The app keeps the last 60 edits. Undo covers clip edits, inspector sliders, track changes and keyframes.",
              "how": "Click Undo in the toolbar, or press Ctrl+Z.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-5"
            },
            {
              "name": "Redo",
              "what": "Repeats an edit that was undone.",
              "how": "Click Redo in the toolbar, press Ctrl+Y, or press Ctrl+Shift+Z.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-6"
            },
            {
              "name": "Autosave",
              "what": "Saves the open project to autosave.nvll-video every 20 seconds while there are unsaved edits. The status bar shows Autosaved HH:mm.",
              "how": "Runs by itself while the project has edits.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-7"
            },
            {
              "name": "Autosave recovery",
              "what": "At start, if an autosave is newer than the saved project, the app asks Open the autosave? Open autosave… in the Recent menu does the same.",
              "how": "At start answer Yes to Open the autosave?, or click Recent, then Open autosave….",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-8"
            },
            {
              "name": "Window controls and placement",
              "what": "Drag the title strip to move the window. The minimize, maximize and close buttons are at the top right. Window position, size and maximized state are remembered for the next start.",
              "how": "Drag the top strip. Click the buttons at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-9"
            },
            {
              "name": "Theme follows Windows",
              "what": "The app uses its light or dark theme from the Windows app theme setting and changes when Windows changes.",
              "how": "Change Settings > Personalization > Colors > Choose your app mode in Windows.",
              "setting": "Windows app mode",
              "status": "",
              "note": "",
              "anchor": "fn-video-10"
            }
          ]
        },
        {
          "name": "Media bin and import",
          "anchor": "group-media-bin-and-import",
          "items": [
            {
              "name": "Import media",
              "what": "Opens a file dialog for several files at once. Each file is read with ffprobe, added to the media bin and placed on the timeline: video and images go to the active video track (V1 if no overlay track is active) and audio goes to A1. A new project takes the name of the first imported file.",
              "how": "Click Import in the toolbar, press Ctrl+I, or click Import media in the empty media bin.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-11"
            },
            {
              "name": "Import files…",
              "what": "The same import action, shown under the media list when the bin has items.",
              "how": "Click Import files… under the media list.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-12"
            },
            {
              "name": "Drop files on the window",
              "what": "Files dropped on the window are imported the same way as the Import button. They go on the active track (V1 or A1 when no overlay or extra audio track is active).",
              "how": "Drag files from Explorer onto the nvll Video window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-13"
            },
            {
              "name": "Drop media on a track",
              "what": "Drops media from the media bin or from Explorer on a track at the drop time. Video and images dropped on an overlay video track start at that time. V1 adds them to the end. Audio dropped on A1 is added to the end. Audio dropped on V1 goes to A1; video dropped on A1 goes to V1. A lock on the track blocks the drop.",
              "how": "Drag a file from the media bin or Explorer onto a timeline track.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-14"
            },
            {
              "name": "Double-click media item",
              "what": "Adds the media to the timeline. Video and images go to the active overlay track at the playhead if one is active, otherwise to the end of V1. Audio always goes to the end of A1; when an overlay track is active, the active track switches back to V1 and the status line says audio goes on A1.",
              "how": "Double-click an item in the media bin.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-15"
            },
            {
              "name": "Add at playhead (media menu)",
              "what": "Adds the media at the playhead. Video goes to the active overlay track if one is active, otherwise to the end of V1. Audio goes to the active extra audio track at the playhead, or makes a new audio track at the playhead. If 8 extra audio tracks already exist it goes to the end of A1 and says so.",
              "how": "Right-click an item in the media bin, then choose Add at playhead.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-16"
            },
            {
              "name": "Add to end (media menu)",
              "what": "Adds the media to the end of its sequential track: V1 for video and images, A1 for audio.",
              "how": "Right-click an item in the media bin, then choose Add to end.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-17"
            },
            {
              "name": "Reveal in Explorer",
              "what": "Opens File Explorer at the media file and selects it.",
              "how": "Right-click an item in the media bin, then choose Reveal in Explorer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-18"
            },
            {
              "name": "Remove from project",
              "what": "Removes the media from the bin and removes every clip made from it. It asks first when the media is on the timeline. The file on disk is not deleted.",
              "how": "Right-click an item in the media bin, then choose Remove from project.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-19"
            },
            {
              "name": "Media properties",
              "what": "Shows the file name, kind, full path, length, size or audio presence, and how many clips use it.",
              "how": "Right-click an item in the media bin, then choose Properties….",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-20"
            },
            {
              "name": "Supported media types",
              "what": "The import dialog accepts video MP4, MOV, MKV, WebM, AVI and M4V; audio MP3, WAV, M4A, AAC, FLAC and OGG; images PNG, JPG, JPEG, BMP, GIF and WEBP. The All files filter allows other files, and ffprobe decides what they are. Images get a 5 second clip by default.",
              "how": "Click Import and look at the file type list.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-21"
            }
          ]
        },
        {
          "name": "Tracks",
          "anchor": "group-tracks",
          "items": [
            {
              "name": "Track layout",
              "what": "The timeline shows video tracks above audio tracks. V1 is the main video track and A1 the main audio track. Extra video tracks are named V2, V3 and so on; extra audio tracks are named A2, A3 and so on. V1 and A1 play clips one after another from the start. Overlay and extra audio tracks place each clip at its own start time.",
              "how": "Click a clip header or a track header to pick the active track. The TRACKS area shows Active track: V1 (or the current name).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-22"
            },
            {
              "name": "+ Video",
              "what": "Adds an overlay video track above V1. The limit is 8 overlay video tracks. The new track becomes the active track.",
              "how": "Click + Video under TRACKS, or right-click a track header and choose Add video track.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-23"
            },
            {
              "name": "+ Audio",
              "what": "Adds an extra audio track below A1. The limit is 8 extra audio tracks. The new track becomes active.",
              "how": "Click + Audio under TRACKS, or right-click a track header and choose Add audio track.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-24"
            },
            {
              "name": "+ Text",
              "what": "Adds a text clip at the playhead to the active video track, or makes a new overlay track when none is active. The new clip starts with the text Your text, lasts 4 seconds, has size 72 and colour #EDEDEF. The TEXT box gets focus with the text selected.",
              "how": "Click + Text under TRACKS.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-25"
            },
            {
              "name": "Remove track",
              "what": "Removes the active overlay or extra audio track and its clips. V1 and A1 stay; the app says so when they are active.",
              "how": "Click Remove under TRACKS.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-26"
            },
            {
              "name": "Move track up / down",
              "what": "Moves the active overlay or extra audio track up or down in its group. Tracks without a custom name are renumbered in the new order.",
              "how": "Click Up or Down under TRACKS.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-27"
            },
            {
              "name": "Rename track",
              "what": "Gives an overlay or extra audio track a custom name. A custom name is kept when tracks move.",
              "how": "Right-click the track header, then choose Rename track….",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-28"
            },
            {
              "name": "Delete track",
              "what": "Deletes an overlay or extra audio track after a confirmation that names the track and warns about its clips.",
              "how": "Right-click the track header, then choose Delete track.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-29"
            },
            {
              "name": "Mute / unmute track",
              "what": "Turns the sound of a track off or on. The picture of a video track stays. The MUTE box on the track header shows MUTED when sound is off; the right-click menu also has Mute / Unmute.",
              "how": "Click the MUTE box on the track header, or right-click the track header and choose Mute or Unmute.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-30"
            },
            {
              "name": "Solo track",
              "what": "Makes other tracks silent while it is on. When a video track is soloed, only soloed video tracks show their picture. SOLO shows on the track header when it is on.",
              "how": "Right-click the track header, then choose Solo. Choose Solo off to end it.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-31"
            },
            {
              "name": "Lock track",
              "what": "Stops clips on the track from being selected, moved, trimmed or dropped on. Clicking the track says it is locked. LOCKED shows on the track header when it is on.",
              "how": "Right-click the track header, then choose Lock track. Choose Unlock track to end it.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-32"
            }
          ]
        },
        {
          "name": "Timeline editing",
          "anchor": "group-timeline-editing",
          "items": [
            {
              "name": "Select a clip",
              "what": "Selects a clip and shows its controls in the CLIP panel. The clip's track becomes the active track.",
              "how": "Click the clip on the timeline. Press Escape to select nothing.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-33"
            },
            {
              "name": "Move the playhead",
              "what": "Moves the playhead to a time. You can click the ruler or empty timeline space, drag across the ruler or empty space, or drag the playhead marker. The preview frame follows the playhead.",
              "how": "Click or drag on the timeline ruler or empty track space.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-34"
            },
            {
              "name": "Move a clip in time",
              "what": "Moves a clip on an overlay or extra audio track left or right. It snaps to the playhead, the start and clip edges.",
              "how": "Drag the body of the clip sideways on its track.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-35"
            },
            {
              "name": "Reorder sequential clips",
              "what": "Changes the order of clips on V1 or A1. Clips play in the new order from the start.",
              "how": "Drag the body of a V1 or A1 clip sideways and drop it at a new place.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-36"
            },
            {
              "name": "Trim a clip by dragging",
              "what": "Makes a clip shorter or longer by dragging its left or right edge. A video clip cannot be made longer than its source. A text clip or image can be made longer. Snapping applies.",
              "how": "Drag the left or right edge of a clip on the timeline.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-37"
            },
            {
              "name": "Trim start to playhead",
              "what": "Removes the part of the selected clip before the playhead. The playhead must be inside the clip.",
              "how": "Select a clip, put the playhead inside it, then click Trim start in the CLIP panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-38"
            },
            {
              "name": "Trim end to playhead",
              "what": "Removes the part of the selected clip after the playhead. The playhead must be inside the clip.",
              "how": "Select a clip, put the playhead inside it, then click Trim end in the CLIP panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-39"
            },
            {
              "name": "Split at playhead",
              "what": "Cuts a clip into two clips at the playhead. It works on the selected clip, or on the V1 clip under the playhead when nothing is selected. The playhead must be inside the clip.",
              "how": "Click Split in the toolbar, press S, or right-click the clip and choose Cut at playhead.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-40"
            },
            {
              "name": "Split here",
              "what": "Cuts a clip at the time you right-clicked, even when the playhead is elsewhere.",
              "how": "Right-click the clip at the wanted time, then choose Split here.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-41"
            },
            {
              "name": "Delete clip",
              "what": "Deletes the selected clip from the timeline. The media stays in the bin.",
              "how": "Click Delete in the toolbar, press Delete, or right-click the clip and choose Delete.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-42"
            },
            {
              "name": "Duplicate clip",
              "what": "Makes a copy of the selected clip. On V1 or A1 the copy is placed right after the original. On an overlay or extra audio track the copy starts at the end of the original. Copies keep text, colour, volume, opacity, scale, angle, position and fades.",
              "how": "Click Duplicate in the toolbar or CLIP panel, press Ctrl+D, or right-click the clip and choose Duplicate.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-43"
            },
            {
              "name": "Copy clip",
              "what": "Copies the selected clip to an internal clipboard for Paste at playhead. Only one clip is held at a time.",
              "how": "Right-click the clip, then choose Copy.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-44"
            },
            {
              "name": "Paste at playhead",
              "what": "Pastes the copied clip. On an overlay or extra audio track it starts at the playhead. On V1 or A1 it is inserted after the right-clicked clip or at the end. Audio clips paste on audio lists and video or text clips on video lists. Paste at playhead in the empty timeline menu uses the active track.",
              "how": "Right-click the clip or empty track space, then choose Paste at playhead.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-45"
            },
            {
              "name": "Rename clip",
              "what": "Gives the clip a label shown on the timeline and in the CLIP panel.",
              "how": "Right-click the clip, then choose Rename…. Type a name and click OK.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-46"
            },
            {
              "name": "Set speed",
              "what": "Sets the playback speed of a clip to 0.5x, 0.75x, 1x, 1.25x, 1.5x or 2x. The clip length on the timeline changes to match the source.",
              "how": "Right-click the clip, choose Set speed, then pick a speed.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-47"
            },
            {
              "name": "Detach audio",
              "what": "Moves the sound of a selected video clip to an extra audio track at the same start time. The picture clip keeps its place and its sound is muted. The app makes a new audio track when needed; the limit is 8 extra audio tracks.",
              "how": "Right-click a video clip that has sound, then choose Detach audio.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-48"
            },
            {
              "name": "Restore audio",
              "what": "Removes the detached sound clip from its audio track and turns the video clip's own sound back on.",
              "how": "Right-click the muted video clip, then choose Restore audio.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-49"
            },
            {
              "name": "Copy clip properties",
              "what": "Shows the clip name, kind, source, in and out times, timeline position, duration, speed, sound state and fades, plus text or transform values.",
              "how": "Right-click the clip, then choose Properties….",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-50"
            },
            {
              "name": "Move clip left / right by button",
              "what": "Moves an overlay clip 0.5 seconds earlier or later. On V1 or A1 it swaps the selected clip with its neighbour.",
              "how": "Select a clip, then click Move left or Move right in the CLIP panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-51"
            },
            {
              "name": "Timeline zoom slider",
              "what": "Changes the timeline scale from 18 to 400 pixels per second. The zoom level is remembered for the next start.",
              "how": "Drag the Zoom slider at the right of the TIMELINE header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-52"
            },
            {
              "name": "Zoom with the mouse wheel",
              "what": "Zooms the timeline in or out around the mouse pointer.",
              "how": "Hold Ctrl and turn the mouse wheel over the timeline.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-53"
            },
            {
              "name": "Zoom to fit",
              "what": "Fits the whole timeline in the visible width.",
              "how": "Right-click empty timeline space, then choose Zoom to fit.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-54"
            },
            {
              "name": "Scroll the timeline",
              "what": "Scrolls a long or tall timeline. Scroll bars appear when needed.",
              "how": "Use the scroll bars of the timeline area, or zoom out with the Zoom slider or Ctrl+wheel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-55"
            },
            {
              "name": "Set in point",
              "what": "Marks the start of the export range at the playhead. The area outside the range is dimmed and marked IN on the ruler.",
              "how": "Click Set in in the TIMELINE header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-56"
            },
            {
              "name": "Set out point",
              "what": "Marks the end of the export range at the playhead. The playhead must be after the in point. OUT shows on the ruler.",
              "how": "Click Set out in the TIMELINE header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-57"
            },
            {
              "name": "Clear in and out points",
              "what": "Removes the in and out points so the full timeline is exported again.",
              "how": "Click Clear in the TIMELINE header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-58"
            },
            {
              "name": "Snapping",
              "what": "When you move, trim or drop a clip, its edges snap to the playhead, the timeline start and nearby clip edges.",
              "how": "Runs by itself while you drag or trim clips and drop media.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-59"
            }
          ]
        },
        {
          "name": "Preview and transport",
          "anchor": "group-preview-and-transport",
          "items": [
            {
              "name": "Play / pause",
              "what": "Plays or pauses the preview with sound. When the project has changed, the app first builds the low-resolution preview proxy; playback starts when it is ready. Playback starts from the beginning when the playhead is at the end.",
              "how": "Click the play button under the preview, or press Space.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-60"
            },
            {
              "name": "Seek slider",
              "what": "Moves the playhead to any point in the timeline and shows that frame.",
              "how": "Click or drag the slider next to the time readout under the preview.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-61"
            },
            {
              "name": "Previous / next frame",
              "what": "Moves the playhead one frame back or forward at the export frame rate.",
              "how": "Click ◀ frame or frame ▶ in the TIMELINE header, or press the Left or Right arrow key.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-62"
            },
            {
              "name": "Time readout",
              "what": "Shows the current playhead time and the full timeline length as minutes, seconds and milliseconds.",
              "how": "Shown beside the play button under the preview.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-63"
            },
            {
              "name": "Paused frame preview",
              "what": "Shows the frame at the playhead. A single clip on V1 without overlays or transitions is read directly with ffmpeg. Overlays and transitions use the composite preview, the same graph as export. A still image is shown as is.",
              "how": "Move the playhead, or pause playback.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-64"
            },
            {
              "name": "Proxy preview quality",
              "what": "Playback uses a low-resolution proxy built with ffmpeg: 640x360 at 30 fps normally, or 480x270 at 24 fps for a heavy timeline (more than 18 video clips or longer than 5 minutes). The badge at the top right of the preview and the PREVIEW area show the size. Export always uses full quality.",
              "how": "Shown in the preview and the PREVIEW area of the inspector.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-65"
            },
            {
              "name": "Preview without picture",
              "what": "When the project has no video clip, the preview says There is no picture. Export will use black video.",
              "how": "Shown in the preview area.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-66"
            }
          ]
        },
        {
          "name": "Clip settings: overlay, text, audio, transitions",
          "anchor": "group-clip-settings-overlay-text-audio-transitions",
          "items": [
            {
              "name": "Overlay position X and Y",
              "what": "Moves an overlay clip sideways (X) or up and down (Y) as a percentage of the frame. The range is -100 to 100, default 0 (centred).",
              "how": "Select a clip on an overlay track, then use X and Y in the OVERLAY area of the CLIP panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-67"
            },
            {
              "name": "Overlay scale",
              "what": "Scales an overlay clip from 10% to 200%, default 100%.",
              "how": "Select an overlay clip, then use Scale in the OVERLAY area.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-68"
            },
            {
              "name": "Overlay angle",
              "what": "Rotates an overlay clip from -180 to 180 degrees, default 0.",
              "how": "Select an overlay clip, then use Angle in the OVERLAY area.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-69"
            },
            {
              "name": "Overlay opacity",
              "what": "Sets overlay transparency from 0% (invisible) to 100% (solid), default 100%.",
              "how": "Select an overlay clip, then use Opacity in the OVERLAY area.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-70"
            },
            {
              "name": "Text content",
              "what": "Edits the words of a text clip. Line breaks are allowed.",
              "how": "Select a text clip, then type in the TEXT box in the CLIP panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-71"
            },
            {
              "name": "Text size",
              "what": "Sets the text size from 12 to 200 pixels. A new text clip starts at 72 pixels.",
              "how": "Select a text clip, then drag the Size slider.",
              "setting": "Size",
              "status": "",
              "note": "",
              "anchor": "fn-video-72"
            },
            {
              "name": "Text colour",
              "what": "Sets the text colour from seven palette colours: #EDEDEF, #0F0F10, #9A9C9F, #4A2B6B, #5C3A84, #8A6D3B and #7A3B3B. New text starts as #EDEDEF.",
              "how": "Select a text clip, then pick a colour in the Colour list.",
              "setting": "Colour",
              "status": "",
              "note": "",
              "anchor": "fn-video-73"
            },
            {
              "name": "Text animation In and Out",
              "what": "Picks an entrance and exit style for a text clip: None, Fade, Slide from left, Slide from right, Slide from bottom, Slide from top, Pop, Typewriter, Word by word or Letter by letter. The styles are written as normal keys or, for Typewriter, Word by word and Letter by letter, as a text reveal.",
              "how": "Select a text clip, pick In and Out under TEXT ANIMATION, then click Apply animation.",
              "setting": "Text animation In / Out",
              "status": "",
              "note": "",
              "anchor": "fn-video-74"
            },
            {
              "name": "Text animation time",
              "what": "Sets how long the text animation takes, from 0.2 to 3 seconds. The default is 0.6 seconds.",
              "how": "Select a text clip, then drag Time under TEXT ANIMATION.",
              "setting": "Time",
              "status": "",
              "note": "",
              "anchor": "fn-video-75"
            },
            {
              "name": "Text animation offset",
              "what": "Delays the animation from the start (In) or from the end (Out) of the clip, from 0 up to the clip length.",
              "how": "Select a text clip, then drag Offset under TEXT ANIMATION.",
              "setting": "Offset",
              "status": "",
              "note": "",
              "anchor": "fn-video-76"
            },
            {
              "name": "Apply text animation",
              "what": "Writes the chosen In and Out styles, time and offset to the text clip. Changing the In or Out list alone does not change the clip until you click this button; time and offset apply at once.",
              "how": "Click Apply animation under TEXT ANIMATION.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-77"
            },
            {
              "name": "Transition type",
              "what": "Adds a transition to a clip on V1 or A1: None, Crossfade, Dissolve, Fade from black or Fade to black. Crossfade and Dissolve overlap the previous clip; the other two fade this clip at its start or end. Overlay clips use the OVERLAY controls instead and do not show this area.",
              "how": "Select a V1 or A1 clip, then pick a type in TRANSITION IN.",
              "setting": "Transition in",
              "status": "",
              "note": "",
              "anchor": "fn-video-78"
            },
            {
              "name": "Transition duration",
              "what": "Sets the transition length from 0.1 to 3 seconds, limited by the clip length. The default is 0.5 seconds.",
              "how": "Select a V1 or A1 clip, then drag the slider under TRANSITION IN.",
              "setting": "Transition duration",
              "status": "",
              "note": "",
              "anchor": "fn-video-79"
            },
            {
              "name": "Audio fade in",
              "what": "Fades the start of a clip on A1 or an extra audio track in from silence, up to 5 seconds or half the clip length.",
              "how": "Select the audio clip, then drag In under AUDIO FADES, or drag the round fade handle at the top left of the clip on the timeline.",
              "setting": "Fade in",
              "status": "",
              "note": "",
              "anchor": "fn-video-80"
            },
            {
              "name": "Audio fade out",
              "what": "Fades the end of a clip on A1 or an extra audio track out to silence, up to 5 seconds or half the clip length.",
              "how": "Select the audio clip, then drag Out under AUDIO FADES, or drag the round fade handle at the top right of the clip on the timeline.",
              "setting": "Fade out",
              "status": "",
              "note": "",
              "anchor": "fn-video-81"
            },
            {
              "name": "Clip volume",
              "what": "Sets the sound level of a clip on A1 or an extra audio track from 0% to 200%. New clips start at 100%.",
              "how": "Select the audio clip, then drag Volume under AUDIO FADES.",
              "setting": "Volume",
              "status": "",
              "note": "",
              "anchor": "fn-video-82"
            }
          ]
        },
        {
          "name": "Masks",
          "anchor": "group-masks",
          "items": [
            {
              "name": "Mask shape",
              "what": "Puts a mask on a clip on an overlay video track: None, Rectangle, Ellipse or Pen. The mask limits where the clip shows. The Pen shape uses a fixed four-point diamond. The mask is centred by default and covers 60% of the frame width and height.",
              "how": "Select an overlay clip, then pick a shape in the MASK area of the CLIP panel.",
              "setting": "Mask shape",
              "status": "",
              "note": "",
              "anchor": "fn-video-83"
            },
            {
              "name": "Mask feather",
              "what": "Softens the mask edge from 0 to 80. A higher value gives a wider soft edge.",
              "how": "Select an overlay clip with a mask, then drag Feather.",
              "setting": "Feather",
              "status": "",
              "note": "",
              "anchor": "fn-video-84"
            },
            {
              "name": "Invert mask",
              "what": "Shows the clip outside the mask shape instead of inside it.",
              "how": "Select an overlay clip with a mask, then tick Invert.",
              "setting": "Invert",
              "status": "",
              "note": "",
              "anchor": "fn-video-85"
            },
            {
              "name": "Mask size and position",
              "what": "The mask size and position follow the mask keys in the KEYFRAMES panel: Mask X (%), Mask Y (%), Mask width and Mask height. These keys appear only after a mask shape is chosen.",
              "how": "Select an overlay clip with a mask, then use the KEYFRAMES panel and pick a Mask property.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-86"
            }
          ]
        },
        {
          "name": "Keyframes",
          "anchor": "group-keyframes",
          "items": [
            {
              "name": "Keyframe property list",
              "what": "Chooses the property to keyframe on the selected clip on an overlay or extra audio track. Choices are Position X (%), Position Y (%), Scale, Rotation (deg), Opacity and, on audio clips, Volume. A text clip also has Text size and Text colour. A clip with a mask also has Mask X (%), Mask Y (%), Mask width and Mask height. The list opens on a property that already has keys when one exists.",
              "how": "Select a clip on an overlay or extra audio track, then pick a property in the KEYFRAMES panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-87"
            },
            {
              "name": "Add key at playhead",
              "what": "Adds a key on the chosen property at the clip time of the playhead, with the value the property has at that moment. If a key already exists there, its value is updated to the current value.",
              "how": "Move the playhead to the wanted time inside the clip, then click Add key.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-88"
            },
            {
              "name": "Delete key",
              "what": "Deletes the selected key, or the key nearest the playhead when no key is selected.",
              "how": "Select a key in the key list, then click Delete key.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-89"
            },
            {
              "name": "Key list",
              "what": "Lists the keys on the chosen property with time, value and ease. Click a key to select it.",
              "how": "Click a row in the list under Add key and Delete key.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-90"
            },
            {
              "name": "Key ease",
              "what": "Sets the curve shape from one key to the next: Linear, Ease in, Ease out, Ease in-out or Bezier. New keys start as Ease in-out.",
              "how": "Select a key, then pick a value in the Ease list.",
              "setting": "Ease",
              "status": "",
              "note": "",
              "anchor": "fn-video-91"
            },
            {
              "name": "Curve editor",
              "what": "Draws the property curve for the clip and marks each key with a dot and the playhead with a line. The curve matches what export writes. Click near a key dot to select it; click elsewhere in the graph to move the playhead to that clip time.",
              "how": "Use the graph in the KEYFRAMES panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-92"
            },
            {
              "name": "Bezier handles",
              "what": "When a key is selected and has a next key, two round handles show the curve between them. Drag a handle to change the curve; the key switches to the Bezier ease.",
              "how": "Select a key, then drag a round handle in the curve editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-93"
            },
            {
              "name": "Previous / next key",
              "what": "Moves the playhead to the previous or next key on the chosen property.",
              "how": "Click ◀ or ▶ under the curve editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-94"
            },
            {
              "name": "Value at playhead",
              "what": "Shows the value of the chosen property at the current clip time.",
              "how": "Shown beside the ◀ and ▶ buttons.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-95"
            }
          ]
        },
        {
          "name": "Export",
          "anchor": "group-export",
          "items": [
            {
              "name": "Open Export video window",
              "what": "Opens the export window for the timeline or the in to out range. It is disabled while the timeline is empty. It warns when media is missing or FFmpeg is missing.",
              "how": "Click Export in the toolbar, click Export video… in the CLIP panel, or press Ctrl+E.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-96"
            },
            {
              "name": "Export file path",
              "what": "Sets the output file. The default is the project folder (or the Videos folder when the project is not saved) with the name <project name>-export.mp4. If the name has no .mp4 ending, the app adds it.",
              "how": "Type in the FILE box in the Export video window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-97"
            },
            {
              "name": "Browse export path",
              "what": "Opens a save dialog to pick the MP4 file name and folder, starting in the current folder.",
              "how": "Click Browse in the Export video window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-98"
            },
            {
              "name": "Resolution",
              "what": "Sets the output size: 1280 x 720 HD, 1920 x 1080 Full HD, 2560 x 1440 QHD or 3840 x 2160 4K UHD. The default comes from the project's last export setting (1920 x 1080 for a new project).",
              "how": "Pick a value in the RESOLUTION list.",
              "setting": "Resolution",
              "status": "",
              "note": "",
              "anchor": "fn-video-99"
            },
            {
              "name": "Frame rate",
              "what": "Sets the output frame rate to 24, 25, 30, 50 or 60 frames per second. The default is 30.",
              "how": "Pick a value in the FRAME RATE list.",
              "setting": "Frame rate",
              "status": "",
              "note": "",
              "anchor": "fn-video-100"
            },
            {
              "name": "Quality",
              "what": "Sets the export quality from 1 to 10: Draft (1-2), Light (3-4), Standard (5-6), High (7-8) or Maximum (9-10). The default is 6 (Standard). The window shows the matching bitrate estimate.",
              "how": "Drag the QUALITY slider.",
              "setting": "Quality",
              "status": "",
              "note": "",
              "anchor": "fn-video-101"
            },
            {
              "name": "Hardware encoding",
              "what": "When ticked, the app tries the hardware H.264 encoders that FFmpeg reports (h264_nvenc, h264_qsv, h264_amf) and then uses software libx264 if none works. When not ticked, it uses software libx264 directly.",
              "how": "Tick or untick Use hardware encoding when available in the Export video window.",
              "setting": "Use hardware encoding when available",
              "status": "",
              "note": "",
              "anchor": "fn-video-102"
            },
            {
              "name": "Export summary",
              "what": "Shows the format, size, frame rate, quality and bitrate estimate, plus the export range and the number of video and audio clips. Also shows the FFmpeg version from the media tools pack.",
              "how": "Shown in the Export video window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-103"
            },
            {
              "name": "Start export",
              "what": "Writes the MP4 with FFmpeg. The video is H.264 (yuv420p, faststart) and the audio is AAC at 192 kbps, 48 kHz, stereo. The app writes a temporary file and moves it into place on success. When the project is saved, the export settings are saved with it.",
              "how": "Click Export in the Export video window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-104"
            },
            {
              "name": "Export progress and cancel",
              "what": "Shows a progress bar, percent and status while FFmpeg runs. Cancel export stops the job and deletes the partial file. Closing the window during an export also cancels it. Esc closes the window when no export is running.",
              "how": "Click Cancel export, or close the window, or wait for the export to finish.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-105"
            },
            {
              "name": "Export range",
              "what": "When in and out points are set on the timeline, only that range is exported. With no points, the full timeline is exported. Audio-only timelines export black video with sound.",
              "how": "Set in and out points in the TIMELINE header, then start an export.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-106"
            }
          ]
        },
        {
          "name": "Media tools pack (FFmpeg)",
          "anchor": "group-media-tools-pack-ffmpeg",
          "items": [
            {
              "name": "FFmpeg status",
              "what": "The status bar says ffmpeg ready or ffmpeg missing. When it is missing, a banner across the window says FFmpeg is missing and that the shared media tools pack is needed to import and export. Import, drop and export are then blocked with a message.",
              "how": "Shown in the banner and at the bottom right of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-107"
            },
            {
              "name": "Get media tools",
              "what": "Downloads the shared nvll Media Tools pack from the nvll site catalogue, checks its byte size and SHA-256, and unpacks it to %LOCALAPPDATA%\\nvll\\packs\\nvll-media-tools\\<version>\\Tools\\ffmpeg. The banner shows download progress and says when the pack is installed. The launcher can install the same pack with nvll Video.",
              "how": "Click Get media tools in the FFmpeg missing banner.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-108"
            },
            {
              "name": "Where the app looks for FFmpeg",
              "what": "The app looks first in a tools\\ffmpeg folder beside the program, then in the shared packs folder. It needs both ffmpeg.exe and ffprobe.exe.",
              "how": "Automatic at startup. The banner hides when the tools are found.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-109"
            }
          ]
        },
        {
          "name": "Keyboard shortcuts",
          "anchor": "group-keyboard-shortcuts",
          "items": [
            {
              "name": "Play or pause",
              "what": "Starts or pauses preview playback. Does not run while the cursor is in a text box.",
              "how": "Space",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-110"
            },
            {
              "name": "Split at playhead",
              "what": "Splits the selected clip, or the V1 clip under the playhead, at the playhead.",
              "how": "S",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-111"
            },
            {
              "name": "Delete clip",
              "what": "Deletes the selected clip. Does not run while the cursor is in a text box.",
              "how": "Delete",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-112"
            },
            {
              "name": "Duplicate clip",
              "what": "Duplicates the selected clip.",
              "how": "Ctrl+D",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-113"
            },
            {
              "name": "Undo",
              "what": "Goes back one edit.",
              "how": "Ctrl+Z",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-114"
            },
            {
              "name": "Redo",
              "what": "Repeats an undone edit.",
              "how": "Ctrl+Shift+Z or Ctrl+Y",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-115"
            },
            {
              "name": "Save project",
              "what": "Saves the project. Works even while the cursor is in a text box.",
              "how": "Ctrl+S",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-116"
            },
            {
              "name": "Open project",
              "what": "Opens the project file dialog.",
              "how": "Ctrl+O",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-117"
            },
            {
              "name": "Import media",
              "what": "Opens the import file dialog.",
              "how": "Ctrl+I",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-118"
            },
            {
              "name": "Open export",
              "what": "Opens the Export video window.",
              "how": "Ctrl+E",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-119"
            },
            {
              "name": "Step one frame back or forward",
              "what": "Moves the playhead one frame. Does not run with Ctrl or Shift held.",
              "how": "Left arrow or Right arrow",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-120"
            },
            {
              "name": "Clear selection",
              "what": "Selects nothing on the timeline.",
              "how": "Escape",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-121"
            },
            {
              "name": "Zoom timeline",
              "what": "Zooms in or out around the pointer.",
              "how": "Ctrl and mouse wheel over the timeline",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-122"
            }
          ]
        },
        {
          "name": "Command line",
          "anchor": "group-command-line",
          "items": [
            {
              "name": "--project <file>",
              "what": "Opens a project on start when the file exists.",
              "how": "nvll-video.exe --project \"C:\\path\\project.nvll-video\"",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-123"
            },
            {
              "name": "--media <files...>",
              "what": "Imports one or more media files on start.",
              "how": "nvll-video.exe --media \"C:\\path\\clip.mp4\"",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-124"
            }
          ]
        },
        {
          "name": "Files and data",
          "anchor": "group-files-and-data",
          "items": [
            {
              "name": "Data folder",
              "what": "Keeps state.json (window, recent projects, zoom), autosave.nvll-video, the cache folder (preview proxies, mask and text images) and video.log in %LOCALAPPDATA%\\nvll\\video.",
              "how": "Shown at the path C:\\Users\\<name>\\AppData\\Local\\nvll\\video.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-125"
            },
            {
              "name": "Data and pack folder overrides",
              "what": "The environment variables NVLL_VIDEO_DATA_DIR and NVLL_PACKS_DIR change the data folder and the shared packs folder.",
              "how": "Set the variable before you start the app.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-126"
            },
            {
              "name": "Project info",
              "what": "The PROJECT area shows the number of media items, clips and tracks, the timeline length and the project file path, or Not saved yet.",
              "how": "Shown at the bottom of the CLIP panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-video-127"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.4.4",
          "title": "Project play state on the launcher Home card.",
          "summary": "nvll Video publishes its open project and play state to the Home now playing card and responds to Play and Pause from the launcher. It reopens at its last size, position and monitor and uses the shared film icon.",
          "points": [
            "Now playing card and play or pause",
            "Shared Film icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.4.3",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.4.2",
          "title": "Grab a frame and a lighter waveform.",
          "summary": "Press G to save the current frame as a PNG in the Files grabs folder and open it in nvll Files. The waveform strip now draws a thin outline instead of a solid block.",
          "points": [
            "G grabs a PNG frame",
            "Opens in Files",
            "Thin waveform outline"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.4.1",
          "title": "Waveform under the timeline.",
          "summary": "A waveform strip under all tracks shows the mixed sound for audio clips and video clips with audio, so cuts can land on the sound.",
          "points": [
            "Bottom waveform strip",
            "Audio and video sound",
            "Click to scrub"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "1.4.0",
          "title": "Masks and curves.",
          "summary": "Masks follow their keyframes, an Invert option is added, and a curve editor shapes keyframes.",
          "points": [
            "Keyed masks",
            "Invert",
            "Curve editor"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "1.3.0",
          "title": "A real video timeline.",
          "summary": "Multi-track timeline with video, audio and text tracks, clip editing and H.264 MP4 export.",
          "points": [
            "Multi-track timeline",
            "Text tracks",
            "MP4 export"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.1.0",
          "title": "Overlays and undo.",
          "summary": "Adds overlay tracks, transitions and undo. Trim and reorder controls land in the same build.",
          "points": [
            "Overlays",
            "Transitions",
            "Undo"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A local video editor for Windows with imports, a timeline and export.",
          "points": [
            "Local editor",
            "Timeline"
          ]
        }
      ],
      "notIncluded": [
        "The right-click menus show key hints Ctrl+C (Copy), Ctrl+V (Paste at playhead), F2 (Rename) and Home (Go to start), and the empty timeline menu shows Ctrl+0 (Zoom to fit). Those keys are not handled by the window keyboard code, so they do not work yet. The menu items themselves work with the mouse.",
        "The KEYFRAMES panel has no control to type or drag a keyframe value. Add key copies the value at the playhead. You can change easing and drag Bezier handles, and text animation presets write their own values.",
        "The Pen mask shape always uses a fixed four-point diamond. There is no control to edit the points.",
        "Clips on extra audio tracks (A2 and up) show the OVERLAY and MASK areas in the inspector, but those controls do not change audio. Mask keys are also offered there.",
        "V1 video sound has no volume or fade controls in the inspector; the sound plays at 100%. Volume and fade controls appear on A1 and extra audio track clips.",
        "The media bin hint says double-click adds a clip at the playhead, but on V1 and A1 it adds the clip to the end of the track. Only an active overlay video track places it at the playhead.",
        "Dropping audio on an extra audio track (A2 and up) sends it to A1 instead. Audio dropped on an overlay video track stays on that video track and is not mixed as sound. Video dropped on an extra audio track stays on that audio track and has no picture. Drag audio from the bin and use Add at playhead to place sound on A2 and up."
      ]
    },
    {
      "id": "player",
      "name": "nvll Player",
      "shortDescription": "A local audio and video player with a folder playlist, resume positions, volume memory and keyboard seeking.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "player.html",
      "guide": {
        "firstStart": [
          "Install nvll Player from the nvll Launcher shelf, or unpack the release ZIP and open nvll-player.exe.",
          "The window opens with an empty playlist (“No folder picked”) and a black viewing area that says “Pick a folder with audio or video”. The status line reads “Offline · local files only”.",
          "Click Open folder and pick a folder. nvll Player lists the supported audio and video files in the top level of that folder, sorted by name.",
          "The last folder, last file, volume and saved positions are kept in %LOCALAPPDATA%\\nvll\\player\\state.json. On the next start, the last folder is loaded again."
        ],
        "basicJob": {
          "title": "Play a file from a folder and move to the next one",
          "steps": [
            "Click Open folder and choose a folder with audio or video files. The playlist shows the files and the file count; the first file is selected and ready.",
            "Click Play in the middle, or press Space. The status line shows “Playing” with the file name, and the position and duration show above the volume slider.",
            "Click Next or Previous to change file. A file picked with Next or Previous starts playing at once. You can also click any file in the playlist.",
            "Press Left or Right to jump back or forward 5 seconds, or drag the Seek slider to any point.",
            "Press Space again to pause. nvll Player saves the position for that file and resumes there next time you open it."
          ]
        },
        "tasks": [
          {
            "title": "Use the real Open folder picker",
            "steps": [
              "Click Open folder. A native Windows folder picker opens with the title “Pick a media folder”.",
              "Pick a folder and click Select Folder. nvll Player lists its supported media files at the top level only; subfolders are not scanned.",
              "If the folder has no supported files, the status line says “No playable files in that folder.” and the viewing area keeps a message.",
              "The folder path shows in the top bar and the file count shows above the playlist."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Move with Previous and Next",
            "steps": [
              "Click Previous or Next under the viewing area. Each press selects the file before or after the current file in the playlist.",
              "The new file starts playing at once if the playlist has a neighbour. At the first or last file, the button stays on that file and does nothing.",
              "You can also click any row in the playlist. That file starts playing at once.",
              "Saved positions belong to each file path, so going back to a file resumes its own saved position."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Seek with the keyboard or slider",
            "steps": [
              "Press Left to jump back 5 seconds or Right to jump forward 5 seconds. nvll Player keeps the position between the start and the end of the file.",
              "Drag the Seek slider to a point in the file. The time label shows current time and total duration, such as 1:05 / 4:20.",
              "Seeking needs a loaded file with a known duration."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Change volume and keep it",
            "steps": [
              "Drag the volume slider at the bottom right. It goes from 0 to 100; the default is 80.",
              "nvll Player saves the volume in state.json and restores it at the next start.",
              "To save the position of the current file, pause it or close the window. While a file plays, the position is also saved every 5 seconds."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Open a file or folder from a shortcut or another app",
            "steps": [
              "Start nvll-player.exe with --folder \"C:\\path\\to\\folder\" to open that folder and select its first file.",
              "Start nvll-player.exe with --file \"C:\\path\\to\\file.mp4\" (or pass the file path as the argument) to load the file's folder with that file selected.",
              "The command line opens the folder and file in the same window. The last folder is saved for the next start."
            ],
            "anchor": "task-5"
          }
        ]
      },
      "groups": [
        {
          "name": "Folder and playlist",
          "anchor": "group-folder-and-playlist",
          "items": [
            {
              "name": "Open folder",
              "what": "Opens the native Windows folder picker titled “Pick a media folder” and loads the supported audio and video files from the top level of the chosen folder, sorted by name. Subfolders are not scanned. The first file is selected; a file is loaded but not played until you press Play.",
              "how": "Click Open folder in the top bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-1"
            },
            {
              "name": "Folder path label",
              "what": "Shows the current folder path in the top bar, with the full path as a tooltip. It shows “No folder picked” before a folder is loaded.",
              "how": "Top bar, next to Open folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-2"
            },
            {
              "name": "Playlist count",
              "what": "Shows the number of supported files in the folder, for example “4 files”.",
              "how": "Top of the playlist, right of PLAYLIST.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-3"
            },
            {
              "name": "Playlist",
              "what": "Lists each supported media file by name. Hovering shows the full path. Clicking a file loads it and starts playback at once.",
              "how": "Click a row in the playlist on the left.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-4"
            },
            {
              "name": "Supported file types",
              "what": "Audio: .mp3, .wav, .wma, .m4a, .aac, .flac, .ogg, .opus. Video: .mp4, .m4v, .mov, .wmv, .avi, .mkv, .webm. The app lists files by extension; actual playback depends on the codecs installed on Windows.",
              "how": "Put supported files in the folder and click Open folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-5"
            },
            {
              "name": "Empty folder message",
              "what": "Shows “This folder has no audio or video files.” in the viewing area and “No playable files in that folder.” in the status line.",
              "how": "Open a folder that has no supported files.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-6"
            },
            {
              "name": "Audio placeholder",
              "what": "For audio files, the viewing area shows the file name and “Audio file” instead of video.",
              "how": "Select an audio file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-7"
            },
            {
              "name": "Last folder restored",
              "what": "Loads the last folder and selects its last file at the next start. It does not start playing by itself.",
              "how": "Close the app and open it again.",
              "setting": "state.json LastFolder, LastFile",
              "status": "",
              "note": "",
              "anchor": "fn-player-8"
            },
            {
              "name": "Command-line folder or file",
              "what": "Opens a folder with --folder or a file with --file (or a bare file path). Passing a file loads its folder with that file selected.",
              "how": "nvll-player.exe --folder <folder>, or nvll-player.exe --file <file>, or nvll-player.exe <file>",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-9"
            }
          ]
        },
        {
          "name": "Playback controls",
          "anchor": "group-playback-controls",
          "items": [
            {
              "name": "Play or pause button",
              "what": "Starts or pauses the selected file. The button label and icon switch between Play and Pause, and the status line shows the playing file or the paused state.",
              "how": "Click Play / Pause under the viewing area, or press Space.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-10"
            },
            {
              "name": "Play or pause shortcut",
              "what": "Toggles playback of the selected file.",
              "how": "Space",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-11"
            },
            {
              "name": "Previous file",
              "what": "Loads and plays the file before the current file in the playlist. At the first file it does nothing.",
              "how": "Click the Previous button (left of Play), or select a playlist row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-12"
            },
            {
              "name": "Next file",
              "what": "Loads and plays the file after the current file in the playlist. At the last file it does nothing.",
              "how": "Click the Next button (right of Play), or select a playlist row.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-13"
            },
            {
              "name": "Seek slider",
              "what": "Moves the playback position through the file. The time label shows the current position and duration, such as 0:42 / 3:15. It shows 0:00 / 0:00 before a file loads.",
              "how": "Drag the Seek slider below the playback buttons.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-14"
            },
            {
              "name": "Seek back 5 seconds",
              "what": "Moves the playback position back 5 seconds, not before the start.",
              "how": "Press Left when no modifier is held.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-15"
            },
            {
              "name": "Seek forward 5 seconds",
              "what": "Moves the playback position forward 5 seconds, not past the end.",
              "how": "Press Right when no modifier is held.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-16"
            },
            {
              "name": "End of file",
              "what": "Stops at the end, resets the saved position for that file to 0, and sets the status line to “Finished.” It does not move to the next file by itself.",
              "how": "Let a file play to the end.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-17"
            },
            {
              "name": "Playback error",
              "what": "Stops playback and shows “Could not play this file.” with the reason in the status line. The error is also written to player.log.",
              "how": "Open a file that Windows cannot decode.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-18"
            }
          ]
        },
        {
          "name": "Position, resume and volume",
          "anchor": "group-position-resume-and-volume",
          "items": [
            {
              "name": "Resume a file",
              "what": "When a file opens, nvll Player seeks to its saved position if the saved point is more than 0.5 seconds in and at least 1 second before the end. The status line shows “Resumed at” and the time. Otherwise the file starts at 0:00.",
              "how": "Play or pause a file, then reopen it from the playlist or the same folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-19"
            },
            {
              "name": "Save the current position",
              "what": "Saves the position of the current file when you pause, switch files, or close the window. While a file plays, it also saves every 5 seconds.",
              "how": "Automatic while playing, when pausing, when switching files and when closing.",
              "setting": "state.json Positions",
              "status": "",
              "note": "",
              "anchor": "fn-player-20"
            },
            {
              "name": "Volume slider",
              "what": "Sets playback volume from 0 to 100. The value is applied at once, saved in state.json and restored at the next start.",
              "how": "Drag the Volume slider at the bottom right.",
              "setting": "state.json Volume",
              "status": "",
              "note": "",
              "anchor": "fn-player-21"
            },
            {
              "name": "Status line",
              "what": "Shows messages such as Ready · video, Playing <file>, Resumed at 1:23, Finished., or an error. The right side shows the state: Loading, Playing or Paused.",
              "how": "Bottom of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-22"
            }
          ]
        },
        {
          "name": "Data and shortcuts",
          "anchor": "group-data-and-shortcuts",
          "items": [
            {
              "name": "State file",
              "what": "Keeps LastFolder, LastFile, Volume and the Positions map from file path to seconds in JSON.",
              "how": "Automatic.",
              "setting": "state.json",
              "status": "",
              "note": "",
              "anchor": "fn-player-23"
            },
            {
              "name": "Data folder",
              "what": "Holds state.json and player.log. The default is %LOCALAPPDATA%\\nvll\\player.",
              "how": "Automatic.",
              "setting": "NVLL_PLAYER_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-player-24"
            },
            {
              "name": "Change the data folder",
              "what": "Sets another folder for state.json and player.log. Set it before you start the app.",
              "how": "Set the environment variable NVLL_PLAYER_DATA_DIR to a folder path, then start nvll Player.",
              "setting": "NVLL_PLAYER_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-player-25"
            },
            {
              "name": "Log file",
              "what": "Writes loaded files, media errors and state errors to player.log in the data folder.",
              "how": "Automatic.",
              "setting": "player.log",
              "status": "",
              "note": "",
              "anchor": "fn-player-26"
            },
            {
              "name": "Window controls",
              "what": "Moves, minimizes, maximizes, restores and closes the window. The window is resizable, with a minimum size of 720 by 480.",
              "how": "Drag the title bar. Double-click the title bar to maximize or restore. Use the Minimize, Maximize and Close buttons at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-27"
            },
            {
              "name": "Dark theme",
              "what": "nvll Player always uses the dark nvll theme. It does not follow the Windows light or dark setting and has no theme button.",
              "how": "Built in; there is no setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-28"
            },
            {
              "name": "Keyboard shortcuts",
              "what": "Space toggles play and pause. Left and Right seek back and forward 5 seconds when no modifier key is held.",
              "how": "Space, Left, Right",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-player-29"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Now playing on the launcher Home card.",
          "summary": "nvll Player publishes its current file and play state to the shared Home widget and accepts Play, Pause, Previous and Next commands from the launcher. It reopens at its last size, position and monitor and uses the shared play-triangle icon.",
          "points": [
            "Now playing card and controls",
            "Shared Play triangle icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A local audio and video player with a folder playlist, resume positions, volume memory and keyboard seeking.",
          "points": [
            "Folder playlist",
            "Resume",
            "Keyboard seeking"
          ]
        }
      ],
      "notIncluded": [
        "End of file stops on “Finished.”; playback does not advance to the next file automatically.",
        "No playlist editing, shuffle, repeat, playback speed, subtitles, drag and drop or media library. Files are read only from the top level of the picked folder.",
        "Codec support depends on Windows Media Foundation. A listed file type may not play if the needed codec is not installed."
      ]
    },
    {
      "id": "terminal",
      "name": "nvll Terminal",
      "shortDescription": "A local tabbed terminal with split panes, shell profiles, folder launch and scrollback, built on a ConPTY session.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "terminal.html",
      "guide": {
        "firstStart": [
          "Install nvll Terminal from the nvll Launcher shelf, or unpack the release ZIP and open nvll-terminal.exe.",
          "The window opens with one tab running PowerShell in your user profile folder (or in the last folder you used). The folder path shows in the top bar.",
          "The toolbar has New tab, Split, Close pane, Open folder and a Profile list. The status line shows the tab count, pane count, active profile and folder.",
          "The last folder and profile are saved in %LOCALAPPDATA%\\nvll\\terminal\\state.json and restored at the next start."
        ],
        "basicJob": {
          "title": "Run a command in a split pane",
          "steps": [
            "Click Split. The tab now shows two panes side by side, both using the profile of the active tab.",
            "Click in the right pane to give it focus. Type a command such as echo hello and press Enter.",
            "Drag the divider between the panes to change their widths.",
            "Click Close pane to close the right pane and stop its shell. The tab goes back to one pane.",
            "Click New tab to start another shell in the same folder with the profile chosen in the Profile list."
          ]
        },
        "tasks": [
          {
            "title": "Open a folder in a new tab",
            "steps": [
              "Click Open folder. A native Windows folder picker opens titled “Pick a folder for the terminal”.",
              "Pick a folder and click Select Folder. nvll Terminal saves it as the current folder, updates the path in the top bar, and opens a new tab in that folder with the selected profile.",
              "Click New tab to open more tabs in the same folder."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Open a folder from nvll Files",
            "steps": [
              "In nvll Files, right-click a folder and choose Open in nvll Terminal.",
              "nvll Files starts nvll Terminal with --folder and the folder path.",
              "nvll Terminal replaces its first tab with a tab running the selected profile in that folder, and shows the folder in the top bar."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Use the available shell profiles",
            "steps": [
              "Open the Profile list in the toolbar. The list shows PowerShell and Command Prompt, plus PowerShell 7 when pwsh.exe is on PATH or in C:\\Program Files\\PowerShell\\7, and Git Bash when bash.exe is in C:\\Program Files\\Git\\bin or %LOCALAPPDATA%\\Programs\\Git\\bin.",
              "Pick a profile, then click New tab. The new tab starts that shell in the current folder.",
              "Each existing tab keeps the profile it started with. Split uses the active tab's profile, not the profile chosen for the next tab.",
              "The chosen profile is saved as LastProfile and restored at the next start."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Scroll back through output and paste text",
            "steps": [
              "Turn the mouse wheel over the terminal, or press PageUp and PageDown, to scroll through earlier output.",
              "Copy text from another app, click in a pane and press Ctrl+Shift+V or Shift+Insert to paste it into the shell.",
              "Type a command and press Enter. The terminal passes text, Enter, Backspace, Tab, Esc, arrow keys, Home, End, Delete, Insert, F1 to F12 and Ctrl+A to Ctrl+Z to the shell."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Manage tabs",
            "steps": [
              "Click New tab or press Ctrl+T to open a tab with the selected profile in the current folder.",
              "Click a tab header to switch to it, or press Ctrl+Tab to move to the next tab.",
              "Click the × on a tab header, or press Ctrl+W, to close the active tab. Closing the last tab closes the window.",
              "The tab header shows the profile name; the active tab has an accent line under it."
            ],
            "anchor": "task-5"
          }
        ]
      },
      "groups": [
        {
          "name": "Tabs",
          "anchor": "group-tabs",
          "items": [
            {
              "name": "New tab button",
              "what": "Opens a new tab in the current folder with the profile selected in the Profile list. The new tab becomes active and the tab count goes up.",
              "how": "Click New tab in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-1"
            },
            {
              "name": "New tab shortcut",
              "what": "Opens a new tab the same as the New tab button.",
              "how": "Ctrl+T",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-2"
            },
            {
              "name": "Tab strip",
              "what": "Shows one header per tab with the profile name. The active tab has an accent line at the bottom. If there are many tabs, the strip scrolls sideways.",
              "how": "Below the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-3"
            },
            {
              "name": "Switch tabs",
              "what": "Shows the selected tab's panes and makes its first pane active.",
              "how": "Click a tab header, or press Ctrl+Tab to move to the next tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-4"
            },
            {
              "name": "Close tab button",
              "what": "Closes that tab and stops its shells. If it was the active tab, the next or previous tab becomes active. If it was the last tab, the window closes.",
              "how": "Click the × on the tab header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-5"
            },
            {
              "name": "Close active tab shortcut",
              "what": "Closes the active tab; closing the last tab closes the window.",
              "how": "Ctrl+W",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-6"
            }
          ]
        },
        {
          "name": "Split panes",
          "anchor": "group-split-panes",
          "items": [
            {
              "name": "Split",
              "what": "Splits the active tab into two side-by-side panes. A second pane starts in the same folder and profile as the active tab. If the tab is already split, the status line says “This tab is already split.” A tab has at most two panes.",
              "how": "Click Split in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-7"
            },
            {
              "name": "Pane divider",
              "what": "Changes the width of the two panes. The two panes share the tab width equally when Split starts.",
              "how": "Drag the 5-pixel divider between the two panes.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-8"
            },
            {
              "name": "Close pane",
              "what": "Closes the right pane and stops its shell, leaving one pane and putting focus back in the left pane. If the tab is not split, it does nothing.",
              "how": "Click Close pane in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-9"
            },
            {
              "name": "Active pane",
              "what": "The pane with keyboard focus receives typing and paste. Click a pane to make it active; the status line shows pane count for the active tab.",
              "how": "Click in a pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-10"
            },
            {
              "name": "Terminal resize",
              "what": "When the window or a split pane changes size, the terminal recalculates rows and columns and resizes the shell session.",
              "how": "Resize the window or drag the pane divider.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-11"
            }
          ]
        },
        {
          "name": "Profiles",
          "anchor": "group-profiles",
          "items": [
            {
              "name": "PowerShell",
              "what": "Runs powershell.exe -NoLogo. Always listed first and always available.",
              "how": "Pick PowerShell in the Profile list, then click New tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-12"
            },
            {
              "name": "Command Prompt",
              "what": "Runs cmd.exe. Always listed and always available.",
              "how": "Pick Command Prompt in the Profile list, then click New tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-13"
            },
            {
              "name": "PowerShell 7",
              "what": "Runs pwsh.exe -NoLogo. Listed only when pwsh.exe is on PATH or at C:\\Program Files\\PowerShell\\7\\pwsh.exe.",
              "how": "Pick PowerShell 7 in the Profile list, then click New tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-14"
            },
            {
              "name": "Git Bash",
              "what": "Runs bash.exe --login -i. Listed only when bash.exe is at C:\\Program Files\\Git\\bin\\bash.exe or %LOCALAPPDATA%\\Programs\\Git\\bin\\bash.exe.",
              "how": "Pick Git Bash in the Profile list, then click New tab.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-15"
            },
            {
              "name": "Profile list",
              "what": "Sets the profile for the next new tab and for tabs opened with Open folder. The choice is saved as LastProfile. The active tab keeps its own profile; Split uses the active tab's profile. The list is built at start.",
              "how": "Choose a profile in the Profile list in the toolbar.",
              "setting": "state.json LastProfile",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-16"
            },
            {
              "name": "Status line",
              "what": "Shows the tab count, the active tab's pane count, the active tab's profile name and the current folder, for example 1 tab · 2 panes · PowerShell · C:\\Users\\you. The right side reads “Offline · local shell”.",
              "how": "Bottom of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-17"
            }
          ]
        },
        {
          "name": "Folders and startup",
          "anchor": "group-folders-and-startup",
          "items": [
            {
              "name": "Open folder",
              "what": "Opens a native folder picker titled “Pick a folder for the terminal”, saves the chosen folder as the current folder and opens a new tab there with the selected profile.",
              "how": "Click Open folder in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-18"
            },
            {
              "name": "Folder path label",
              "what": "Shows the current folder in the top bar with the full path as a tooltip. New tabs and tabs from the Profile list use this folder.",
              "how": "Top bar, after the nvll terminal label.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-19"
            },
            {
              "name": "Open in nvll Terminal from Files",
              "what": "nvll Files passes a folder to nvll Terminal. nvll Terminal closes its first tab and opens one tab in that folder with the selected profile instead.",
              "how": "In nvll Files, right-click a folder and choose Open in nvll Terminal.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-20"
            },
            {
              "name": "Command-line folder",
              "what": "Starts in the folder given with --folder or as a bare folder path, replacing the first tab's folder the same way as the Files menu.",
              "how": "nvll-terminal.exe --folder \"C:\\path\\to\\folder\", or nvll-terminal.exe \"C:\\path\\to\\folder\"",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-21"
            },
            {
              "name": "Default folder and restore",
              "what": "On first start, uses your user profile folder. Later starts use LastFolder when it still exists, and restore LastProfile.",
              "how": "Close the app and open it again.",
              "setting": "state.json LastFolder, LastProfile",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-22"
            }
          ]
        },
        {
          "name": "Typing, keys and scrolling",
          "anchor": "group-typing-keys-and-scrolling",
          "items": [
            {
              "name": "Type in the shell",
              "what": "Sends typed characters to the active pane. The active pane has a text caret and takes focus when clicked.",
              "how": "Click in a terminal pane and type.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-23"
            },
            {
              "name": "Special keys",
              "what": "Passes Enter, Backspace, Tab, Esc, Up, Down, Left, Right, Home, End, Delete, Insert and F1 to F12 to the shell as terminal key sequences.",
              "how": "Press those keys in the active pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-24"
            },
            {
              "name": "Ctrl key combinations",
              "what": "Ctrl+A to Ctrl+Z send the matching control characters to the shell. Ctrl+V paste is handled separately; Ctrl+Shift+V also pastes.",
              "how": "Press Ctrl and a letter in the active pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-25"
            },
            {
              "name": "Paste",
              "what": "Pastes clipboard text into the active pane.",
              "how": "Press Ctrl+Shift+V or Shift+Insert.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-26"
            },
            {
              "name": "Mouse wheel scroll",
              "what": "Scrolls the terminal view through earlier output. New shell output jumps the view back to the bottom.",
              "how": "Turn the mouse wheel over a terminal pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-27"
            },
            {
              "name": "PageUp and PageDown",
              "what": "Scroll the terminal view back and forward through the scrollback buffer.",
              "how": "Press PageUp or PageDown in the active pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-28"
            },
            {
              "name": "Process exit",
              "what": "When the shell process ends, the pane stays open and shows [process exited]. Closing the tab closes the pane.",
              "how": "Type exit in the shell, or let the process end.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-29"
            },
            {
              "name": "Shell start error",
              "what": "If the shell cannot start, the pane shows “$ nvll Terminal: could not start the terminal.” with the reason, and the error is logged.",
              "how": "Automatic if a profile command fails to start.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-30"
            }
          ]
        },
        {
          "name": "Window, theme and data",
          "anchor": "group-window-theme-and-data",
          "items": [
            {
              "name": "Window controls",
              "what": "Moves, minimizes, maximizes, restores and closes the window. The window is resizable, with a minimum size of 720 by 440.",
              "how": "Drag the title bar. Double-click the title bar to maximize or restore. Use the Minimize, Maximize and Close buttons at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-31"
            },
            {
              "name": "Dark theme",
              "what": "nvll Terminal always uses the dark nvll theme. It does not follow the Windows light or dark setting and has no theme button.",
              "how": "Built in; there is no setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-32"
            },
            {
              "name": "State file",
              "what": "Keeps LastFolder and LastProfile in JSON.",
              "how": "Automatic on tab changes, folder changes, profile changes and close.",
              "setting": "state.json",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-33"
            },
            {
              "name": "Data folder",
              "what": "Holds state.json and terminal.log. The default is %LOCALAPPDATA%\\nvll\\terminal.",
              "how": "Automatic.",
              "setting": "NVLL_TERMINAL_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-34"
            },
            {
              "name": "Change the data folder",
              "what": "Sets another folder for state.json and terminal.log. Set it before you start the app.",
              "how": "Set the environment variable NVLL_TERMINAL_DATA_DIR to a folder path, then start nvll Terminal.",
              "setting": "NVLL_TERMINAL_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-35"
            },
            {
              "name": "Log file",
              "what": "Writes shell starts, stops and errors to terminal.log in the data folder.",
              "how": "Automatic.",
              "setting": "terminal.log",
              "status": "",
              "note": "",
              "anchor": "fn-terminal-36"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared prompt icon, tiny tab icons and window memory.",
          "summary": "nvll Terminal shows the shared prompt glyph in tabs and the window title, reopens at its last size, position and monitor, and follows the built-in themes and accent hue.",
          "points": [
            "Shared Prompt icon and tab glyph",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A local tabbed terminal with split panes, shell profiles, folder launch and scrollback.",
          "points": [
            "Tabs",
            "Split panes",
            "Shell profiles"
          ]
        }
      ],
      "notIncluded": [
        "The New tab tooltip says Ctrl+Shift+T and the Split tooltip says Ctrl+Shift+D, but those keys are not wired. The working shortcuts are Ctrl+T for a new tab, Ctrl+W to close the active tab and Ctrl+Tab to switch tabs; use the Split button to split.",
        "No text selection or copy, search, tab rename or reorder, more than two panes per tab, or settings window."
      ]
    },
    {
      "id": "read",
      "name": "nvll Read",
      "shortDescription": "A local PDF and EPUB reader with page navigation, zoom, contents, bookmarks and highlights saved to nvll Notes.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "read.html",
      "guide": {
        "firstStart": [
          "Install nvll Read from the nvll Launcher shelf, or unpack the release ZIP and open nvll-read.exe.",
          "The window opens empty with “Open a PDF or EPUB file” and an Open file button. The status line reads “Offline reader”.",
          "Click Open, press Ctrl+O, or click Open file in the empty state to pick a .pdf or .epub file.",
          "PDF pages are drawn by the Windows PDF engine. EPUB books are read from the file on this PC. Bookmarks are stored in %LOCALAPPDATA%\\nvll\\read\\bookmarks.json."
        ],
        "basicJob": {
          "title": "Highlight a PDF page into nvll Notes",
          "steps": [
            "Click Open and pick a PDF. Enter the page to highlight with Next page, Previous page, the arrow keys or the CONTENTS list.",
            "Click Highlight. The “Save highlight to Notes” dialog opens with “Highlight on page N” in the text box, where N is the current page.",
            "Type or paste the passage in the box. Click Save to Notes or press Enter; click Cancel or press Esc to close without saving.",
            "nvll Read adds the highlight to %LOCALAPPDATA%\\nvll\\notes\\Reading highlights - <book name>.md and writes “Saved highlight to Notes: Reading highlights - <book name>.md” in the status line.",
            "Open nvll Notes to read the highlight. It has a link back to the book file at #page=N."
          ]
        },
        "tasks": [
          {
            "title": "Open a PDF or EPUB",
            "steps": [
              "Click Open, press Ctrl+O, or click Open file in the empty state.",
              "The native file picker shows Books (*.pdf;*.epub), PDF (*.pdf) and EPUB (*.epub) filters.",
              "Pick a file. The title bar shows the file name; the bottom-right shows the full path; the status line shows the book title and page count.",
              "You can also start nvll-read.exe with a file path, and with --page N to start at a page or chapter. If you pass --page before the file, it still applies.",
              "If the file cannot be opened, the status line shows “Could not open the file.” and the reason, and the empty state stays visible."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Move through pages and zoom",
            "steps": [
              "Click Previous page or Next page in the toolbar to move one page or chapter at a time. The page label shows your position, for example 3 / 12.",
              "Press Left or Right to move back or forward when focus is not inside the EPUB text pane.",
              "Click Zoom out or Zoom in, or press Ctrl+Minus or Ctrl+Plus, to change zoom by 25%. The range is 50% to 300%; zoom resets to 100% when you open another book.",
              "For an EPUB, scroll the text pane with the mouse wheel or scroll bar to read within the chapter."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Jump with Contents",
            "steps": [
              "Look at the CONTENTS list on the left. For a PDF it shows the file's outline entries when one can be read; otherwise it lists Page 1, Page 2 and so on.",
              "For an EPUB it shows the book's navigation entries, then the NCX entries, or chapter titles when neither is present.",
              "Click an entry to jump to that page, chapter or section. The current entry stays selected as you move."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Add, visit and remove bookmarks",
            "steps": [
              "Go to the page you want and click Bookmark. The page is added under BOOKMARKS; the status line shows “Bookmarked page N.”",
              "Click a bookmark in the list to jump to its page. Bookmarks are sorted by page.",
              "To remove a bookmark, go to that page and click Remove. The status line shows “Bookmark removed.”",
              "Bookmarks are saved for each file path in bookmarks.json and stay after you close the app."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Highlight text in an EPUB",
            "steps": [
              "Open an EPUB and drag the mouse over the passage in the reading pane to select it.",
              "Click Highlight. The selected text is used at once, without a dialog window.",
              "If nothing is selected, the status line says “Select text in the book first, then click Highlight.”",
              "nvll Read adds the highlight to Reading highlights - <book name>.md in nvll Notes, with the page number and a link back to the file."
            ],
            "anchor": "task-5"
          }
        ]
      },
      "groups": [
        {
          "name": "Open and read",
          "anchor": "group-open-and-read",
          "items": [
            {
              "name": "Open file",
              "what": "Opens a native picker for .pdf and .epub files. Picking a file loads it and resets zoom to 100%. The picker starts in the current book's folder when one is open.",
              "how": "Click Open in the toolbar, or press Ctrl+O.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-1"
            },
            {
              "name": "Open from empty state",
              "what": "Opens the same file picker when no book is open.",
              "how": "Click Open file in the middle of the empty window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-2"
            },
            {
              "name": "Unsupported file message",
              "what": "Shows “Choose a PDF or EPUB file.” in the status line and keeps the current view.",
              "how": "Pick a file that is not .pdf or .epub.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-3"
            },
            {
              "name": "Command-line file and page",
              "what": "Opens the file at start. --page N starts at page or chapter N for a PDF or EPUB; the value is clamped to the book length.",
              "how": "nvll-read.exe \"C:\\path\\book.pdf\" --page 3, or nvll-read.exe --page 3 \"C:\\path\\book.epub\"",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-4"
            },
            {
              "name": "Previous page",
              "what": "Moves to the previous PDF page, or the previous EPUB chapter. At the first page it does nothing.",
              "how": "Click Previous page in the toolbar, or press Left when focus is not inside the EPUB reading pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-5"
            },
            {
              "name": "Next page",
              "what": "Moves to the next PDF page, or the next EPUB chapter. At the last page it does nothing.",
              "how": "Click Next page in the toolbar, or press Right when focus is not inside the EPUB reading pane.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-6"
            },
            {
              "name": "Page label",
              "what": "Shows the current page and total pages, for example 4 / 24. For EPUB it counts chapters; it shows — / — before a book loads.",
              "how": "Toolbar, between the Previous and Next buttons.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-7"
            },
            {
              "name": "PDF page view",
              "what": "Shows the current PDF page as an image, centered in a scrolling pane. Pages scroll with the scroll bars when the page is wider or taller than the window.",
              "how": "Open a PDF.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-8"
            },
            {
              "name": "EPUB reading pane",
              "what": "Shows one EPUB chapter as selectable text with headings, paragraphs, lists, quotes, code, images and horizontal rules. Links are shown in muted colour and are not clickable. Select text with the mouse to copy or highlight.",
              "how": "Open an EPUB.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-9"
            },
            {
              "name": "Title and file path",
              "what": "The title bar shows the file name. The bottom-right status shows the full file path, with the path as a tooltip, trimmed with an ellipsis if it is long.",
              "how": "Open a book.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-10"
            },
            {
              "name": "Status line",
              "what": "Shows messages such as “Opening file…”, “Page 3 of 12 · book.pdf”, chapter title and page count, bookmark and highlight messages, or errors.",
              "how": "Bottom left of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-11"
            }
          ]
        },
        {
          "name": "Zoom",
          "anchor": "group-zoom",
          "items": [
            {
              "name": "Zoom in",
              "what": "Increases zoom by 25% up to 300%. For a PDF the page is drawn again at the new size; for an EPUB the text zoom changes at once.",
              "how": "Click Zoom in in the toolbar, or press Ctrl+Plus (Ctrl and + or the = key).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-12"
            },
            {
              "name": "Zoom out",
              "what": "Decreases zoom by 25% down to 50%. For a PDF the page is drawn again at the new size; for an EPUB the text zoom changes at once.",
              "how": "Click Zoom out in the toolbar, or press Ctrl+Minus (Ctrl and -).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-13"
            },
            {
              "name": "Zoom label",
              "what": "Shows the current zoom from 50% to 300%, starting at 100% each time a book opens.",
              "how": "Toolbar, between Zoom out and Zoom in.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-14"
            }
          ]
        },
        {
          "name": "Contents list",
          "anchor": "group-contents-list",
          "items": [
            {
              "name": "PDF outline",
              "what": "Lists the outline entries read from the PDF, with each title jumping to its page. When no outline can be read, the list falls back to Page 1, Page 2 and so on for every page.",
              "how": "CONTENTS list on the left. Click an entry to jump.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-15"
            },
            {
              "name": "EPUB contents",
              "what": "Lists the EPUB 3 navigation entries, or the EPUB 2 NCX entries, or chapter titles when neither is present. Entries that point to a section jump to that section and scroll it into view; entries without an anchor go to the top of the chapter.",
              "how": "CONTENTS list on the left. Click an entry to jump.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-16"
            },
            {
              "name": "Current contents selection",
              "what": "Marks the contents entry for the PDF page or EPUB chapter you are reading.",
              "how": "Move pages or chapters; the list follows.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-17"
            }
          ]
        },
        {
          "name": "Bookmarks",
          "anchor": "group-bookmarks",
          "items": [
            {
              "name": "Add bookmark",
              "what": "Adds the current page or EPUB chapter to the book's bookmark list with the current date and time. A page can be bookmarked once; a second try shows “Page N is already bookmarked.” The list is saved at once and sorted by page.",
              "how": "Go to the page and click Bookmark in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-18"
            },
            {
              "name": "Remove bookmark",
              "what": "Removes the bookmark on the current page. If there is none, the status line shows “No bookmark on page N.”",
              "how": "Go to the bookmarked page and click Remove in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-19"
            },
            {
              "name": "Bookmarks list",
              "what": "Shows “Page N” for PDF bookmarks and “Page N · <chapter title>” for EPUB bookmarks. Clicking a row jumps to that page or chapter.",
              "how": "BOOKMARKS list on the left, below CONTENTS.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-20"
            },
            {
              "name": "Bookmark storage",
              "what": "Stores bookmarks per book in bookmarks.json, keyed by the book's full path and matched without regard to letter case. The data folder is %LOCALAPPDATA%\\nvll\\read.",
              "how": "Automatic.",
              "setting": "bookmarks.json",
              "status": "",
              "note": "",
              "anchor": "fn-read-21"
            }
          ]
        },
        {
          "name": "Highlights to nvll Notes",
          "anchor": "group-highlights-to-nvll-notes",
          "items": [
            {
              "name": "Highlight in a PDF",
              "what": "Opens the “Save highlight to Notes” dialog with “Highlight on page N” pre-filled in the Highlight text box and a hint that the quote saves into nvll Notes with a link back to the page. Edit or replace the text, then save. The PDF page is an image, so there is no text selection on the page itself.",
              "how": "Go to the page and click Highlight in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-22"
            },
            {
              "name": "Highlight in an EPUB",
              "what": "Saves the text currently selected in the EPUB reading pane at once, without a dialog. If no text is selected, the status line shows “Select text in the book first, then click Highlight.”",
              "how": "Select text with the mouse in the EPUB pane, then click Highlight in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-23"
            },
            {
              "name": "Save or cancel a PDF highlight",
              "what": "Save to Notes (or Enter) writes the highlight and closes the dialog. Cancel (or Esc) closes the dialog without writing.",
              "how": "Save to Notes or Cancel in the highlight dialog; Enter or Esc.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-24"
            },
            {
              "name": "Highlight note file",
              "what": "Writes Markdown to %LOCALAPPDATA%\\nvll\\notes\\Reading highlights - <book file name without extension>.md. The first highlight creates the file with a heading and the book path. Each highlight adds a heading like “## Page N · 2026-12-16 14:05”, the quote as a Markdown block quote, and a link like [Open book.pdf at page N](file:///...#page=N).",
              "how": "Automatic when a highlight is saved.",
              "setting": "Reading highlights - <book>.md",
              "status": "",
              "note": "",
              "anchor": "fn-read-25"
            },
            {
              "name": "Highlight length and empty quote",
              "what": "A quote is trimmed; a long quote is cut at 4000 characters with an ellipsis. If the PDF highlight box is empty, the quote text becomes “Page N”.",
              "how": "Automatic when saving.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-26"
            },
            {
              "name": "Save confirmation and errors",
              "what": "On success the status line shows “Saved highlight to Notes: Reading highlights - <book>.md”. On failure it shows “Could not save the highlight.” and the reason, and logs the error.",
              "how": "Automatic after Save to Notes or Highlight.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-27"
            },
            {
              "name": "Notes folder location",
              "what": "Highlights go to the shared nvll Notes folder, %LOCALAPPDATA%\\nvll\\notes. Set NVLL_NOTES_DATA_DIR to use another Notes folder; nvll Read and nvll Notes must use the same folder to see the same notes.",
              "how": "Automatic; use the environment variable before starting the app.",
              "setting": "NVLL_NOTES_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-read-28"
            }
          ]
        },
        {
          "name": "EPUB support details",
          "anchor": "group-epub-support-details",
          "items": [
            {
              "name": "EPUB structure",
              "what": "Reads the EPUB package (container.xml, OPF, spine) locally from the .epub ZIP file. Chapters are listed by chapter in spine order; the contents list uses EPUB 3 nav entries when present, then EPUB 2 NCX, then chapter titles. Book title comes from the OPF title, or the file name if missing.",
              "how": "Open a .epub file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-29"
            },
            {
              "name": "Images and formatting",
              "what": "Renders headings, paragraphs, bold, italic, code, block quotes, ordered and unordered lists, preformatted text, images inside the EPUB (up to 640 by 800 pixels) and horizontal rules. Tables are read as their text content; CSS layout is not applied.",
              "how": "Open an EPUB chapter.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-30"
            },
            {
              "name": "EPUB errors",
              "what": "An invalid EPUB, a missing container.xml, missing package file, DRM-protected book or damaged archive shows “Could not open the file.” with the reason in the status line. If one chapter fails to parse, its raw text is shown in muted colour and the error is logged.",
              "how": "Open a bad or protected EPUB.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-31"
            }
          ]
        },
        {
          "name": "Window, shortcuts and data",
          "anchor": "group-window-shortcuts-and-data",
          "items": [
            {
              "name": "Window controls",
              "what": "Moves, minimizes, maximizes, restores and closes the window. The window is resizable, with a minimum size of 780 by 520.",
              "how": "Drag the title bar. Double-click the title bar to maximize or restore. Use the Minimize, Maximize and Close buttons at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-32"
            },
            {
              "name": "Dark theme",
              "what": "nvll Read always uses the dark nvll theme. It does not follow the Windows light or dark setting and has no theme button.",
              "how": "Built in; there is no setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-33"
            },
            {
              "name": "Keyboard shortcuts",
              "what": "Ctrl+O opens a book. Ctrl+Plus zooms in and Ctrl+Minus zooms out by 25%. Left and Right move to the previous or next page or chapter when focus is not in the EPUB reading pane.",
              "how": "Ctrl+O, Ctrl+Plus, Ctrl+Minus, Left, Right",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-read-34"
            },
            {
              "name": "Data folder",
              "what": "Holds bookmarks.json and read.log. The default is %LOCALAPPDATA%\\nvll\\read.",
              "how": "Automatic.",
              "setting": "NVLL_READ_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-read-35"
            },
            {
              "name": "Change the data folder",
              "what": "Sets another folder for bookmarks.json and read.log. Set it before you start the app.",
              "how": "Set the environment variable NVLL_READ_DATA_DIR to a folder path, then start nvll Read.",
              "setting": "NVLL_READ_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-read-36"
            },
            {
              "name": "Log file",
              "what": "Writes opened files, contents jumps, outline or EPUB parse errors and highlight saves to read.log in the data folder.",
              "how": "Automatic.",
              "setting": "read.log",
              "status": "",
              "note": "",
              "anchor": "fn-read-37"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A local PDF and EPUB reader with page navigation, zoom, contents, bookmarks and highlights saved to nvll Notes.",
          "points": [
            "PDF and EPUB",
            "Contents",
            "Notes highlights"
          ]
        }
      ],
      "notIncluded": [
        "A PDF page is shown as an image. You cannot select text on the page; Highlight opens a text dialog for you to type or paste the quote.",
        "Links in an EPUB are shown as text and are not clickable.",
        "No search inside a book, no editing, no text-to-speech, no EPUB CSS layout, and no reopening of the last book at start. The app does not open itself from a PDF or EPUB file association unless you pass the file on the command line."
      ]
    },
    {
      "id": "board",
      "name": "nvll Board",
      "shortDescription": "A local visual board of notes, files, images and web links with connections, pan and zoom, a dot-grid Map view and saved positions as a JSON file.",
      "version": "1.1.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "board.html",
      "guide": {
        "firstStart": [
          "Install nvll Board from the nvll Launcher shelf, or unpack the release ZIP and open nvll-board.exe.",
          "The window opens with an empty “Untitled board” and the hint “Drop notes, files, images and web links here”. The status line shows 0 items · 0 connections · 100%.",
          "Cards are added with the Note, File, Image and Link buttons, or by dropping files, images, web links or plain text onto the board.",
          "The board is saved as a .nvllboard.json file when you click Save or press Ctrl+S. After that, changes save automatically about 0.5 seconds after you stop, and the last board opens again at the next start from %LOCALAPPDATA%\\nvll\\board\\state.json.",
          "Click Map in the toolbar to turn on the grey dot-grid plane and fit all cards into view. Click Map again to return to the flat board; card positions stay the same."
        ],
        "basicJob": {
          "title": "Make a small board with a note, a link and a connection",
          "steps": [
            "Click Note. A note card appears with “New note / Double-click to edit”. Double-click the card, type your text and click Save.",
            "Click Link. In the Web link dialog type a title and an address such as example.com, then click Save. nvll Board adds https:// when no scheme is typed, and puts the card on the board.",
            "Click Connect. Click the note card and then the link card. A line joins them and Connect mode ends.",
            "Drag either card to move it. Its connection line follows; hold the mouse on the card and drag.",
            "Click Save. On an untitled board this opens a Save dialog with the default name board.nvllboard.json. Pick a folder and click Save; the title bar shows the file name without the unsaved mark."
          ]
        },
        "tasks": [
          {
            "title": "Add a note and edit it",
            "steps": [
              "Click Note in the toolbar. A new note card appears in the next free slot around the centre of the view.",
              "Double-click the note card, or drop plain text from another app onto the board to make a note already filled in.",
              "In the Note window, type the text and click Save or press Enter. Click Cancel or press Esc to leave the text as it was.",
              "The card shows the first lines of the text; drag it to move it."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Add files and images, including drag from Windows Explorer",
            "steps": [
              "Click File or Image and pick a file in the native dialog. A File or Image card appears with the file name and path.",
              "Or open Windows Explorer, drag one or more files onto the board and release. Dropped files and images appear centered on the pointer in board coordinates, taking zoom and pan into account; each further card in the same drop cascades 24 pixels down and right. Image types (.png, .jpg, .jpeg, .gif, .bmp, .webp, .tif, .tiff) become image cards with a preview when the image can be read; other files become file cards.",
              "Image cards show the preview. Both File and Image cards show a card title and the path under it.",
              "Double-click a File or Image card to open the file in its Windows default app. If the file has moved or been deleted, the status line shows a message.",
              "Dropping a web address (http:// or https://) makes a link card; dropping other text makes a note card at the drop point."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Add and edit a web link",
            "steps": [
              "Click Link to open the Web link dialog.",
              "Type an optional Title and an Address such as example.com or https://example.com, then click Save. An address without a scheme gets https:// added.",
              "If the Title is blank, the card title uses the site host name. A blank address shows “Enter a web address.” in the dialog.",
              "Double-click a link card to edit its title and address. The link text is shown in the accent colour. Clicking the card selects it and drags it; to open the page, select and copy the address from the dialog."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Move, connect and delete cards",
            "steps": [
              "Click a card to select it. The selected card gets an accent border. Drag the card to move it; connected lines follow and the new position is saved, at any zoom or pan and in Map view.",
              "Click Connect. The button changes to Cancel and the status line says “Connect: pick the first item”. Click the first card, then a different second card. A line joins them and Connect ends.",
              "If the two cards are already connected, the status line says “Those items are already connected.” Clicking the same card twice says “Pick a different item to connect.”",
              "To cancel Connect mode, click Connect again, click empty canvas, or press Esc.",
              "Select a card and click Delete, or press the Delete key when not typing in a box, to remove the card and all its connections."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Pan, zoom and reset the view",
            "steps": [
              "Drag empty canvas with the left button to pan, or drag with the right or middle button anywhere on the board. A left-drag on empty canvas also clears the selection.",
              "Turn the mouse wheel over the board to zoom around the pointer, or click Zoom out and Zoom in for 10% steps around the centre. Zoom runs from 25% to 250%.",
              "Click Reset view (the 100% button) to return zoom to 100% and pan to 0, 0. Cards keep their positions.",
              "The status line shows the item count, connection count and zoom, for example 3 items · 1 connection · 100%.",
              "Click Map to switch on Map view: a grey dot grid appears behind the cards and the view fits all cards with padding. Pan, zoom and drag cards as usual; click Map again to hide the grid without moving any card."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Use Map view and drop cards anywhere",
            "steps": [
              "Click Map in the toolbar. The Map button shows the purple selected accent, a subtle grey dot grid appears on the near-black plane, and the view fits every card with 70 units of padding. On an empty board it returns to 100% at pan 0, 0.",
              "Drag a card, drag empty canvas to pan, and turn the wheel to zoom. The dot grid moves and scales with the board; cards still select, drag, connect and double-click to edit or open.",
              "Drop a file, image, web address or plain text on the plane. The first card appears centered on the drop point in board coordinates, respecting zoom and pan; further cards in the same drop cascade 24 pixels down and right.",
              "Click Map again. The dot grid hides, the flat near-black backdrop returns and card positions do not change. The MapView flag is saved in the board file with Zoom, PanX and PanY."
            ],
            "anchor": "task-6"
          },
          {
            "title": "Save, reopen and start from another app",
            "steps": [
              "Click Save or press Ctrl+S. An untitled board opens a Save dialog with the default name board.nvllboard.json; a board that already has a file saves at once.",
              "The title bar shows “Untitled board” or the file name, with “· unsaved” while there are changes not yet written. Once the board has a file, changes save automatically about 0.5 seconds after you stop.",
              "Click Open or press Ctrl+O to pick a .nvllboard.json or .json board. Clicking New or pressing Ctrl+N makes a blank untitled board without asking about changes.",
              "Start nvll-board.exe with a file path, or --file <path>, to open or create that board file. Otherwise the last board opens at start, or a blank board if there is none."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Send a file from nvll Files to the board",
            "steps": [
              "Right-click a file in nvll Files and pick Send to, then nvll Board.",
              "nvll Board opens the last saved board, or a new board when there is none, and adds the file as a card. Image types become Image cards with a preview; other files become File cards.",
              "The board saves to %LOCALAPPDATA%\\nvll\\board\\board.nvllboard.json when it had no file yet, or to its current board file. The status line says Sent <name> to Board."
            ],
            "anchor": "task-8"
          }
        ]
      },
      "groups": [
        {
          "name": "Add cards",
          "anchor": "group-add-cards",
          "items": [
            {
              "name": "Note button",
              "what": "Adds a note card with “New note” and “Double-click to edit” in the next free slot around the centre of the view. The card is selected and the board becomes unsaved.",
              "how": "Click Note in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-1"
            },
            {
              "name": "File button",
              "what": "Opens a native file picker titled “Add a file” with the All files filter and adds the picked file as a File card showing the file name and path. The file is linked by its path, not copied.",
              "how": "Click File in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-2"
            },
            {
              "name": "Image button",
              "what": "Opens a native file picker titled “Add an image” with an image filter and adds the picked file as an Image card with a preview when the image can be loaded. The image is linked by its path, not copied.",
              "how": "Click Image in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-3"
            },
            {
              "name": "Link button",
              "what": "Opens the Web link dialog with Title and Address boxes and adds a link card when you save. An address with no scheme gets https:// added; a blank title uses the host name.",
              "how": "Click Link in the toolbar, fill in Title and Address, and click Save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-4"
            },
            {
              "name": "Link dialog validation and cancel",
              "what": "Shows “Enter a web address.” when Address is blank and keeps the dialog open. Cancel or Esc closes without adding or changing a card.",
              "how": "In the Web link dialog, click Save with an empty Address, or click Cancel / press Esc.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-5"
            },
            {
              "name": "Drop files and images from Explorer",
              "what": "Accepts files dropped from Windows Explorer or another app. Each dropped image extension becomes an Image card; every other file becomes a File card. The first dropped card is centered on the pointer in board coordinates, taking zoom and pan into account; each further card in the same drop cascades 24 pixels down and right.",
              "how": "Drag one or more files from Windows Explorer and release them on the board.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-6"
            },
            {
              "name": "Drop web link text",
              "what": "Dropped or dragged text that starts with http:// or https:// becomes a link card centered on the drop point, with the host name as title.",
              "how": "Drag selected URL text from a browser or another app and drop it on the board.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-7"
            },
            {
              "name": "Drop plain text",
              "what": "Dropped text that is not a web address becomes a note card with that text, placed at the drop point.",
              "how": "Drag selected plain text from another app and drop it on the board.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-8"
            },
            {
              "name": "Card slot placement",
              "what": "Cards added with the Note, File, Image and Link buttons go into a six-slot grid around the centre of the current view; each further set of six shifts 24 pixels down and right. Pan and zoom decide where those slots land. Dropped cards use the pointer position instead.",
              "how": "Automatic when adding cards.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-9"
            },
            {
              "name": "Note window",
              "what": "Opens when you double-click a note card. Edit the note in the Note text box, then click Save or press Enter. Click Cancel or press Esc to close without changing the note.",
              "how": "Double-click a note card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-10"
            },
            {
              "name": "Open a file or image card",
              "what": "Opens the linked file or image in its Windows default app if the file still exists. If the file is missing, the status line shows “Could not open the file.” or does nothing.",
              "how": "Double-click a File or Image card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-11"
            }
          ]
        },
        {
          "name": "Edit, select and connect",
          "anchor": "group-edit-select-and-connect",
          "items": [
            {
              "name": "Select a card",
              "what": "Marks a card as selected with an accent border. A left-click on empty canvas clears the selection.",
              "how": "Click a card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-12"
            },
            {
              "name": "Drag a card",
              "what": "Moves the card in the board coordinates, taking zoom into account, and updates its connection lines as it moves. It works at any pan and zoom and in Map view. The new position is saved when you release the mouse; a click without moving selects the card only.",
              "how": "Hold the left mouse button on a card and drag.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-13"
            },
            {
              "name": "Edit a link card",
              "what": "Opens the Web link dialog filled with the card's title and address. Save updates the card, the status line and the board; Cancel or Esc closes without changes.",
              "how": "Double-click a link card.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-14"
            },
            {
              "name": "Connect two cards",
              "what": "Starts Connect mode. Click the first card, then a different second card, to draw a line between their edges. Connect mode then ends. The same pair cannot be connected twice; the status line says “Those items are already connected.”",
              "how": "Click Connect, then click two cards.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-15"
            },
            {
              "name": "Cancel Connect",
              "what": "Leaves Connect mode without adding a line. Connect returns to its normal label.",
              "how": "Click Connect again while in Connect mode, click empty canvas, or press Esc.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-16"
            },
            {
              "name": "Delete a card",
              "what": "Removes the selected card from the board and removes every connection attached to it. Updates the item and connection counts and marks the board unsaved.",
              "how": "Select the card and click Delete, or press the Delete key when focus is not in a text box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-17"
            },
            {
              "name": "Clear selection",
              "what": "Removes the selection border and leaves connect mode first if it is active.",
              "how": "Press Esc, or click empty canvas.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-18"
            }
          ]
        },
        {
          "name": "View: pan and zoom",
          "anchor": "group-view-pan-and-zoom",
          "items": [
            {
              "name": "Pan with empty canvas",
              "what": "Drags the whole board view and clears the selection.",
              "how": "Hold the left mouse button on empty canvas and drag.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-19"
            },
            {
              "name": "Pan with right or middle drag",
              "what": "Drags the whole board view from anywhere on the board, including over cards.",
              "how": "Hold the right or middle mouse button and drag.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-20"
            },
            {
              "name": "Zoom with the mouse wheel",
              "what": "Zooms in or out around the pointer position, from 25% to 250% in 10% steps. The status line and Zoom label update.",
              "how": "Turn the mouse wheel over the board.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-21"
            },
            {
              "name": "Zoom out button",
              "what": "Zooms out by 10% around the centre of the viewport, down to 25%.",
              "how": "Click the Zoom out button in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-22"
            },
            {
              "name": "Zoom in button",
              "what": "Zooms in by 10% around the centre of the viewport, up to 250%.",
              "how": "Click the Zoom in button in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-23"
            },
            {
              "name": "Reset view",
              "what": "Sets zoom to 100% and pan to 0, 0. Cards do not move. Marks the board unsaved.",
              "how": "Click the Reset view button labelled 100% in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-24"
            },
            {
              "name": "Empty board hint",
              "what": "Shows “Drop notes, files, images and web links here” with a short tip while the board has no cards. It hides when the first card is added.",
              "how": "Automatic on an empty board.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-25"
            },
            {
              "name": "Map view button",
              "what": "Turns Map view on or off. When on, the button shows the purple selected accent, the grey dot-grid plane appears behind the cards and the view fits all cards. When off, the grid hides and the flat near-black backdrop returns without moving any card. The choice is saved as MapView in the board file.",
              "how": "Click Map in the toolbar (AutomationId MapViewButton).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-26"
            },
            {
              "name": "Dot-grid map plane",
              "what": "A subtle grey dot grid on the near-black viewport behind the cards. It pans and zooms with the board, and a small MAP VIEW badge sits at the top left. Cards keep working as cards: select, drag, connect, edit and open.",
              "how": "Turn on Map view.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-27"
            },
            {
              "name": "Fit all cards",
              "what": "When Map view is turned on and the board has cards, sets zoom between 25% and 250% and pans the plane so every card fits with 70 units of padding around the group. An empty board returns to zoom 100% and pan 0, 0.",
              "how": "Turn on Map view.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-28"
            },
            {
              "name": "Flat backdrop",
              "what": "When Map view is off, the viewport shows the plain near-black background with no dot grid or badge. Zoom, pan and card positions are unchanged.",
              "how": "Turn Map view off.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-29"
            }
          ]
        },
        {
          "name": "Board files",
          "anchor": "group-board-files",
          "items": [
            {
              "name": "New board",
              "what": "Clears the view to a blank untitled board with zoom 100% and pan 0, 0. It does not ask to save the current board. The status line says “New board.”",
              "how": "Click New or press Ctrl+N.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-30"
            },
            {
              "name": "Open board",
              "what": "Opens a native picker titled “Open board” with filters for nvll Board (*.nvllboard.json) and JSON (*.json). Loads the cards, connections and view from the file. On error, the status line shows “Could not open the board.” with the reason.",
              "how": "Click Open or press Ctrl+O.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-31"
            },
            {
              "name": "Save board",
              "what": "Saves to the current file and shows “Saved <file name>”. If the board has no file yet, opens a Save dialog titled “Save board” with the default name board.nvllboard.json; adds the .nvllboard.json extension when none is typed.",
              "how": "Click Save or press Ctrl+S.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-32"
            },
            {
              "name": "Auto-save",
              "what": "Once the board has a file, any change starts a 500 ms timer and saves quietly when it ends. Closing the window also saves the board if it has a file. An untitled board never auto-saves.",
              "how": "Automatic after you have saved the board once.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-33"
            },
            {
              "name": "Unsaved marker",
              "what": "The title strip shows the file name or “Untitled board”, with “· unsaved” while changes are waiting to save.",
              "how": "Top bar, after nvll board.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-34"
            },
            {
              "name": "Last board restore",
              "what": "Keeps the full path of the last saved or opened board in state.json and opens it at the next start when the file still exists. Otherwise a blank untitled board opens.",
              "how": "Close the app and open it again.",
              "setting": "state.json LastBoard",
              "status": "",
              "note": "",
              "anchor": "fn-board-35"
            },
            {
              "name": "Command-line board",
              "what": "Opens the file given with --file or as a bare path. If the file does not exist, creates it as a new empty board file.",
              "how": "nvll-board.exe --file \"C:\\path\\plan.nvllboard.json\", or nvll-board.exe \"C:\\path\\plan.nvllboard.json\"",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-36"
            },
            {
              "name": "Board file format",
              "what": "JSON with Schema (1), Items (each with Id, Kind, X, Y, Width, Height and Text, Title or Target), Edges (Id, FromId, ToId), Zoom, PanX, PanY and MapView (true when Map view is on). File and image cards store absolute paths to the files and do not embed the file contents, so moving the source files breaks those cards.",
              "how": "Open a saved .nvllboard.json in a text editor.",
              "setting": ".nvllboard.json",
              "status": "",
              "note": "",
              "anchor": "fn-board-37"
            }
          ]
        },
        {
          "name": "Window, shortcuts and data",
          "anchor": "group-window-shortcuts-and-data",
          "items": [
            {
              "name": "Window controls",
              "what": "Moves, minimizes, maximizes, restores and closes the window. The window is resizable, with a minimum size of 800 by 520.",
              "how": "Drag the title bar. Double-click the title bar to maximize or restore. Use the Minimize, Maximize and Close buttons at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-38"
            },
            {
              "name": "Dark theme",
              "what": "nvll Board always uses the dark nvll theme. It does not follow the Windows light or dark setting and has no theme button.",
              "how": "Built in; there is no setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-39"
            },
            {
              "name": "Shortcuts",
              "what": "Ctrl+N makes a new board, Ctrl+O opens a board, Ctrl+S saves the board, Delete deletes the selected card, and Esc cancels Connect mode or clears the selection.",
              "how": "Ctrl+N, Ctrl+O, Ctrl+S, Delete, Esc",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-40"
            },
            {
              "name": "Status line",
              "what": "Shows item count, connection count and zoom, plus Connect prompts and messages such as Saved or errors. The right side reads “Offline · saved as a file”.",
              "how": "Bottom of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-board-41"
            },
            {
              "name": "Data folder",
              "what": "Holds state.json and board.log. The default is %LOCALAPPDATA%\\nvll\\board.",
              "how": "Automatic.",
              "setting": "NVLL_BOARD_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-board-42"
            },
            {
              "name": "Change the data folder",
              "what": "Sets another folder for state.json and board.log. Set it before you start the app.",
              "how": "Set the environment variable NVLL_BOARD_DATA_DIR to a folder path, then start nvll Board.",
              "setting": "NVLL_BOARD_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-board-43"
            },
            {
              "name": "Log file",
              "what": "Writes open, save and open-file errors to board.log in the data folder.",
              "how": "Automatic.",
              "setting": "board.log",
              "status": "",
              "note": "",
              "anchor": "fn-board-44"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.1.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.1.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.1.1",
          "title": "Files on the board from nvll Files.",
          "summary": "Send to nvll Board in nvll Files adds the file to the current board as a file card or image card and saves the board.",
          "points": [
            "Send to Board",
            "File and image cards",
            "Auto-save"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.1.0",
          "title": "Map view.",
          "summary": "Map view adds a grey dot grid and fits all cards on screen. Dropped files, images and links land under the pointer.",
          "points": [
            "Map view",
            "Dot grid",
            "Drop at pointer"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "Notes, files, images and links sit on a local canvas. Drag cards, connect them with lines, pan, zoom and save the board.",
          "points": [
            "Local canvas",
            "Connections",
            "Saved boards"
          ]
        }
      ],
      "notIncluded": [
        "No undo or redo, card resizing handles, multi-select, text formatting or export to an image.",
        "Clicking a link card does not open the web address; double-click edits the link in the Web link dialog.",
        "File and image cards link to absolute paths and do not embed the file contents."
      ]
    },
    {
      "id": "search",
      "name": "nvll Search",
      "shortDescription": "One search box across the shelf. Finds a file, a note, a bookmark, an open tab and a setting, and opens the result. Opens from the launcher or with Ctrl+Alt+F.",
      "version": "1.0.2",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "search.html",
      "guide": {
        "firstStart": [
          "Install nvll Search from the nvll Launcher shelf, or unpack the release ZIP and open nvll-search.exe.",
          "The window opens with the search box ready. Type a word to search files, notes, bookmarks, open tabs and settings.",
          "Open nvll Search again from the nvll Launcher tile or press Ctrl+Alt+F in any app. The last window comes to the front with the text selected.",
          "The footer shows the shortcut and the result count. Click Settings to open the one nvll Settings window."
        ],
        "basicJob": {
          "title": "Find one file, one note, one bookmark, a tab and a setting",
          "steps": [
            "Type part of a file name in the Files folders. A File result appears; press Enter or double-click it to open the folder and select the file in nvll Files.",
            "Type part of a note title or its text. A Note result appears; press Enter to open it in nvll Notes.",
            "Type part of a bookmark title or address. A Bookmark result appears; press Enter to open the address in nvll Browser.",
            "Type part of the title of a tab that was open in nvll Browser. A Tab result appears; press Enter to open it in nvll Browser.",
            "Type theme, accent, channel or shortcut. A Setting result appears; press Enter to open nvll Settings."
          ]
        },
        "tasks": [
          {
            "title": "Find a file and open it in nvll Files",
            "steps": [
              "Type part of the file or folder name. Files come from the current and pinned folders in nvll Files, open tabs, Desktop, Documents and Downloads (two folder levels deep).",
              "Pick a File or Folder result and press Enter. nvll Files opens the folder and selects the file, or opens the folder."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Find a note",
            "steps": [
              "Type part of a note title or its first lines. Notes are read from %LOCALAPPDATA%\\nvll\\notes, or from the Notes data folder in portable mode.",
              "Press Enter to open the note in nvll Notes."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Find a bookmark or an open tab",
            "steps": [
              "Type part of a bookmark title or address, or part of a tab title or address.",
              "Press Enter. nvll Browser opens with the address."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Find a setting",
            "steps": [
              "Type theme, accent, update channel, shortcut or portable.",
              "Setting results show the current value. Press Enter to open nvll Settings."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Use the keyboard",
            "steps": [
              "Press Ctrl+Alt+F to bring nvll Search forward from any app.",
              "Type a query. Press Down to move into the results, Enter to open the first or selected result, Esc to close the window."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Search a portable shelf",
            "steps": [
              "Start nvll Search from a folder that has nvll-portable.flag at its top, or set NVLL_PORTABLE_ROOT to that folder.",
              "Search reads the files, notes and browser data inside that folder, not the normal user profile folders."
            ],
            "anchor": "task-6"
          }
        ]
      },
      "groups": [
        {
          "name": "Search and results",
          "anchor": "group-search-and-results",
          "items": [
            {
              "name": "Search box",
              "what": "One text box. Results update about 160 ms after typing stops. Terms are split on spaces and all terms must match.",
              "how": "Type in the box at the top of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-1"
            },
            {
              "name": "File and Folder results",
              "what": "Finds files and folders from nvll Files last folder, pinned folders, open tabs, Desktop, Documents and Downloads, up to two folder levels. Up to 700 entries are indexed.",
              "how": "Type part of a name.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-2"
            },
            {
              "name": "Note results",
              "what": "Finds .md notes in the Notes folder. The title comes from the first # heading or the file name, and the sub line shows the first text.",
              "how": "Type part of a note title or text.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-3"
            },
            {
              "name": "Bookmark and Tab results",
              "what": "Reads bookmarks.json and session.json from the browser data folder. Bookmark folders are skipped.",
              "how": "Type part of a bookmark or open tab title or address.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-4"
            },
            {
              "name": "Setting results",
              "what": "Shows Theme, Accent, Update channel, Search shortcut, Settings shortcut and Portable mode with the current value.",
              "how": "Type a setting name such as theme or accent.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-5"
            },
            {
              "name": "Open results",
              "what": "Double-click or press Enter on a result. Files open in nvll Files, notes in nvll Notes, bookmarks and tabs in nvll Browser, and settings in nvll Settings.",
              "how": "Press Enter or double-click.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-6"
            }
          ]
        },
        {
          "name": "Shortcut and window",
          "anchor": "group-shortcut-and-window",
          "items": [
            {
              "name": "Global search shortcut",
              "what": "Registers Ctrl+Alt+F at startup. The shortcut is read from the Search shortcut setting in shelf.json. Pressing it shows the window and selects the search text.",
              "how": "Press Ctrl+Alt+F from any app.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-7"
            },
            {
              "name": "Settings button",
              "what": "Opens nvll Settings, the one window for theme, accent, update channel and shortcuts.",
              "how": "Click Settings beside the search box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-8"
            },
            {
              "name": "Command line query",
              "what": "Accepts --query TEXT to open with a search already typed.",
              "how": "Run nvll-search.exe --query theme.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-search-9"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.2",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "One search across the shelf.",
          "summary": "nvll Search is a new shelf app with one box for files, notes, bookmarks, open tabs and settings.",
          "points": [
            "Files, notes, bookmarks, tabs, settings",
            "Ctrl+Alt+F shortcut",
            "Opens from the launcher"
          ]
        }
      ],
      "notIncluded": [
        "Search does not read file contents; it matches file and folder names.",
        "The file scan covers two folder levels and stops after 700 entries.",
        "Notes locked with the vault password are listed by their title only."
      ]
    },
    {
      "id": "tables",
      "name": "nvll Tables",
      "shortDescription": "A CSV and TSV table editor with sort, filter, find, editable cells, rows and columns, and simple formulas. Saves back to the same file after an overwrite warning.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "tables.html",
      "guide": {
        "firstStart": [
          "Install nvll Tables from the nvll Launcher shelf, or unpack the release ZIP and open nvll-tables.exe.",
          "Click Open to pick a .csv or .tsv file. You can also start the app with a file path: nvll-tables.exe C:\\data\\prices.csv.",
          "The grid shows column letters across the top and row numbers down the left. The bottom bar shows the row and column counts.",
          "Cell edits stay in the window until you click Save. Save shows an Overwrite warning before it replaces the file."
        ],
        "basicJob": {
          "title": "Open a CSV, edit a cell, add a formula and save",
          "steps": [
            "Click Open and pick a CSV or TSV file.",
            "Click a cell and type a new value. Press Enter to move down one row, or click another cell. Formula cells show their result and show the formula when you click into them.",
            "Click a cell and type =A1+B2 to add two cells, or =SUM(A1:A5) to total a range.",
            "Click Add row or Add column to extend the table. Select a cell and click Delete row or Delete column to remove it.",
            "Click Save. Read the Overwrite warning and click Overwrite to replace the original file."
          ]
        },
        "tasks": [
          {
            "title": "Sort the rows by one column",
            "steps": [
              "Click the column letter button at the top of the column, for example B. The first click sorts A–Z (small to large).",
              "Click the same column letter again to reverse the sort. The header shows ▲ or ▼.",
              "You can also select any cell in the column and click Sort A–Z or Sort Z–A in the toolbar.",
              "Numbers sort as numbers and text sorts without case. Sorting changes the display order and the saved file order when you save."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Filter rows",
            "steps": [
              "Type text in the Filter rows box above the grid.",
              "Only rows with that text in any visible column stay on screen. The status bar shows how many rows are shown.",
              "Clear the Filter rows box to show every row again."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Find text in the table",
            "steps": [
              "Type the text in the Find text box.",
              "Click Find next, or press Enter in the Find box.",
              "nvll Tables selects the next matching cell and scrolls it into view. Click Find next again to move to the next match."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Use a formula",
            "steps": [
              "Click a cell and type a formula that starts with =, for example =A1+B2.",
              "Use cell addresses with a column letter and row number, such as C4. Ranges use a colon: A1:A10.",
              "Available functions are SUM, AVG, MIN, MAX and COUNT. For example =SUM(B2:B8) or =AVG(C2:C5).",
              "Press Enter or click another cell. The cell shows the result. Click the cell again to see and edit the formula."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Add or remove a row or column",
            "steps": [
              "Click Add row to add an empty row at the bottom. Click Add column to add an empty column at the right.",
              "Click the × at the right of a column header to delete that column, or the × in a row header to delete that row.",
              "You can also select a cell and click Delete row or Delete column in the toolbar."
            ],
            "anchor": "task-5"
          }
        ]
      },
      "groups": [
        {
          "name": "File",
          "anchor": "group-file",
          "items": [
            {
              "name": "Open a CSV or TSV file",
              "what": "Opens a file picker for .csv and .tsv files and loads the table into the grid. The file name shows in the title bar and status bar.",
              "how": "Click Open in the toolbar, or press Ctrl+O.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-1"
            },
            {
              "name": "Open a file from the command line",
              "what": "Opens the app and loads the file path passed on the command line.",
              "how": "Run nvll-tables.exe with a .csv or .tsv file path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-2"
            },
            {
              "name": "Save to the same file",
              "what": "Writes the table back to the open file in the same format: comma for .csv, tab for .tsv. Quoted fields are kept.",
              "how": "Click Save in the toolbar, or press Ctrl+S.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-3"
            },
            {
              "name": "Overwrite warning",
              "what": "Before Save replaces an existing file, a dialog asks Overwrite or Cancel. Cancel leaves the file unchanged.",
              "how": "Click Save on an open file, then choose Overwrite or Cancel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-4"
            },
            {
              "name": "Save a new table",
              "what": "When no file is open yet, Save asks for a name and format (.csv or .tsv). The file is then written and later saves use the same path.",
              "how": "Click Save with no file open.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-5"
            },
            {
              "name": "Delimiter detection",
              "what": "A .tsv file uses tabs. A .csv file uses commas. Other files use whichever of tab or comma appears more in the first line.",
              "how": "Open the file; the delimiter is picked automatically.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-6"
            }
          ]
        },
        {
          "name": "Rows and columns",
          "anchor": "group-rows-and-columns",
          "items": [
            {
              "name": "Add row",
              "what": "Adds one empty row at the bottom of the table.",
              "how": "Click Add row in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-7"
            },
            {
              "name": "Add column",
              "what": "Adds one empty column at the right of the table with the next column letter.",
              "how": "Click Add column in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-8"
            },
            {
              "name": "Delete row",
              "what": "Removes the row of the selected cell. When only one row is left, its cells are cleared instead.",
              "how": "Select a cell and click Delete row, or click × in the row header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-9"
            },
            {
              "name": "Delete column",
              "what": "Removes the column of the selected cell. When only one column is left, its cells are cleared instead.",
              "how": "Select a cell and click Delete column, or click × in the column header.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-10"
            },
            {
              "name": "Edit a cell",
              "what": "A cell takes text, numbers or a formula. The change updates the table and any formula that uses the cell. Enter moves down one row; Esc restores the value before the edit.",
              "how": "Click a cell and type. Press Enter to move down.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-11"
            },
            {
              "name": "Cell address label",
              "what": "Shows the address of the selected cell, for example B4.",
              "how": "Click any cell and read the bottom-right corner.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-12"
            }
          ]
        },
        {
          "name": "Sort, filter and find",
          "anchor": "group-sort-filter-and-find",
          "items": [
            {
              "name": "Sort by a column",
              "what": "Sorts the visible rows by that column. Clicking the same column again reverses the order. Numbers compare as numbers, text compares without case.",
              "how": "Click the column letter button at the top of the grid.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-13"
            },
            {
              "name": "Sort A–Z",
              "what": "Sorts by the selected column, or by the last sorted column, small to large.",
              "how": "Click Sort A–Z in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-14"
            },
            {
              "name": "Sort Z–A",
              "what": "Sorts by the selected column, or by the last sorted column, large to small.",
              "how": "Click Sort Z–A in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-15"
            },
            {
              "name": "Filter rows",
              "what": "Shows only rows where any column contains the typed text. The status bar counts the rows shown.",
              "how": "Type in the Filter rows box above the grid.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-16"
            },
            {
              "name": "Clear the filter",
              "what": "Shows every row again.",
              "how": "Clear the Filter rows box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-17"
            },
            {
              "name": "Find text",
              "what": "Finds the next cell that contains the typed text and selects it. Matching wraps around to the top when it reaches the end.",
              "how": "Type in the Find text box and click Find next, or press Enter in the box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-18"
            },
            {
              "name": "Focus the find box",
              "what": "Moves focus to the Find text box and selects its text.",
              "how": "Press Ctrl+F.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-19"
            }
          ]
        },
        {
          "name": "Formulas",
          "anchor": "group-formulas",
          "items": [
            {
              "name": "Cell references and arithmetic",
              "what": "A formula starts with = and can use cell addresses such as A1 or C12 with +, −, *, / and parentheses. The cell shows the result and shows the formula while it has focus.",
              "how": "Type a formula in a cell, for example =A1+B2 or =(A1+A2)/2.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-20"
            },
            {
              "name": "SUM",
              "what": "Adds the numbers in a range or list of cells. Text and blank cells in a range are skipped.",
              "how": "Type =SUM(A1:A10) or =SUM(A1,B1,C1).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-21"
            },
            {
              "name": "AVG",
              "what": "Averages the numbers in a range or list of cells. A range with no numbers shows #DIV/0!.",
              "how": "Type =AVG(A1:A10).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-22"
            },
            {
              "name": "MIN",
              "what": "Returns the smallest number in a range or list. An empty range returns 0.",
              "how": "Type =MIN(A1:A10).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-23"
            },
            {
              "name": "MAX",
              "what": "Returns the largest number in a range or list. An empty range returns 0.",
              "how": "Type =MAX(A1:A10).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-24"
            },
            {
              "name": "COUNT",
              "what": "Counts the numeric cells in a range or the values in a list.",
              "how": "Type =COUNT(A1:A10).",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-25"
            },
            {
              "name": "Formula errors",
              "what": "A circular reference shows #CYCLE!, a missing or bad reference shows #REF!, division by zero shows #DIV/0!, an unknown function shows #NAME? and bad syntax shows #ERROR.",
              "how": "Shown in the cell in place of the result.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-26"
            }
          ]
        },
        {
          "name": "Data and window",
          "anchor": "group-data-and-window",
          "items": [
            {
              "name": "CSV and TSV files",
              "what": "Files are read and written as UTF-8 text. Fields with commas, tabs, quotes or new lines are quoted, and quotes inside a field are doubled.",
              "how": "Open or Save a .csv or .tsv file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-27"
            },
            {
              "name": "Formulas are saved",
              "what": "Save keeps the formulas in the file as typed, for example =A1+B2. Opening the file again shows the computed results again.",
              "how": "Automatic on Save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-28"
            },
            {
              "name": "Data folder and log",
              "what": "nvll Tables writes tables.log to %LOCALAPPDATA%\\nvll\\tables. Table files stay where you opened them.",
              "how": "Set NVLL_TABLES_DATA_DIR to use another data folder for the log.",
              "setting": "NVLL_TABLES_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-tables-29"
            },
            {
              "name": "Window controls and shortcuts",
              "what": "Drag the title bar to move the window and double-click it to maximize or restore. Ctrl+O opens, Ctrl+S saves and Ctrl+F finds. The window is resizable with a minimum size of 760 by 480.",
              "how": "Title bar and keyboard shortcuts.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-30"
            },
            {
              "name": "Dark theme",
              "what": "nvll Tables always uses the dark nvll theme with purple for focus, selection and the caret.",
              "how": "Built in; there is no setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-tables-31"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A CSV and TSV editor with sort, filter, find, editable cells, rows and columns, and simple formulas.",
          "points": [
            "CSV and TSV",
            "Sort and filter",
            "Simple formulas"
          ]
        }
      ],
      "notIncluded": [
        "There is no undo history, no multiple sheets, no charts and no pivot tables.",
        "Only the five formulas SUM, AVG, MIN, MAX and COUNT are available. There are no other functions.",
        "There is no warning when you close with unsaved changes; Save is manual.",
        "Very large files are drawn as one control per cell, so files with many thousands of rows will be slow to open."
      ]
    },
    {
      "id": "compress",
      "name": "nvll Compress",
      "shortDescription": "Zip and unzip with a progress bar. Open an archive like a folder, browse inside, extract one file or all, and make a ZIP from picked files or a folder using built-in code.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "compress.html",
      "guide": {
        "firstStart": [
          "Install nvll Compress from the nvll Launcher shelf, or unpack the release ZIP and open nvll-compress.exe.",
          "Click Open archive to pick a .zip file, or start the app with a path: nvll-compress.exe C:\\Downloads\\files.zip.",
          "The archive opens at its top folder. Folders show as rows; double-click a folder to open it and click Up to go back.",
          "The Extract to box starts as a folder beside the archive with the archive name. Change it or click Browse… to pick another folder."
        ],
        "basicJob": {
          "title": "Open a ZIP, browse inside, extract one file and extract all",
          "steps": [
            "Click Open archive and pick a .zip file.",
            "Double-click a folder row to enter it. Click Up to return to the parent folder.",
            "Click a file row and click Extract file. The progress bar fills and the status bar shows the saved path.",
            "Click Extract all to unpack every file and folder into the Extract to folder.",
            "Click Zip files… or Zip folder… to make a new ZIP. The new archive opens in the same window."
          ]
        },
        "tasks": [
          {
            "title": "Make a ZIP from a folder",
            "steps": [
              "Click Zip folder… in the toolbar and pick a folder.",
              "nvll Compress writes <folder name>.zip beside the folder. The folder itself becomes the top folder inside the ZIP.",
              "When it finishes, the new ZIP opens in the archive view and the status bar shows its path."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Make a ZIP from picked files",
            "steps": [
              "Click Zip files… and pick one or more files in the file dialog.",
              "nvll Compress writes <first file name>.zip beside the first picked file and adds each picked file at the top level of the ZIP.",
              "The new ZIP opens in the archive view."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Delete or replace a file inside an archive",
            "steps": [
              "There is no delete or rename inside an archive. Extract the archive to a folder instead.",
              "Use Extract all, edit the files in the Extract to folder, then use Zip folder… on that folder."
            ],
            "anchor": "task-3"
          }
        ]
      },
      "groups": [
        {
          "name": "Open and browse an archive",
          "anchor": "group-open-and-browse-an-archive",
          "items": [
            {
              "name": "Open archive",
              "what": "Opens a file picker for .zip files and loads the archive entries. The entries load from the ZIP central directory so browsing is instant.",
              "how": "Click Open archive in the toolbar, or press Ctrl+O.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-1"
            },
            {
              "name": "Open an archive from the command line",
              "what": "Starts nvll Compress with that ZIP already open.",
              "how": "Run nvll-compress.exe with a .zip file path.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-2"
            },
            {
              "name": "Open a folder inside the archive",
              "what": "Shows the files and subfolders inside that folder. The path line shows where you are.",
              "how": "Double-click a folder row, or select it and press Enter.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-3"
            },
            {
              "name": "Go up one folder",
              "what": "Moves the view back to the parent folder. At the top folder it does nothing.",
              "how": "Click Up in the path bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-4"
            },
            {
              "name": "Entry list columns",
              "what": "Shows Name, Type (Folder or File), Size and Compressed size for each direct child of the current folder.",
              "how": "The list in the middle of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-5"
            },
            {
              "name": "Archive path line",
              "what": "Shows the open archive name and your folder path inside it.",
              "how": "The line below the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-6"
            }
          ]
        },
        {
          "name": "Extract",
          "anchor": "group-extract",
          "items": [
            {
              "name": "Extract to folder",
              "what": "The folder where extracted files go. It starts as a new folder beside the archive, named after the archive, and can be edited.",
              "how": "The Extract to box below the path bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-7"
            },
            {
              "name": "Browse destination",
              "what": "Opens a folder picker and puts the chosen folder in the Extract to box.",
              "how": "Click Browse… beside the Extract to box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-8"
            },
            {
              "name": "Extract file",
              "what": "Extracts the selected file from the archive into the Extract to folder under its path inside the archive. The progress bar shows bytes copied. Folder rows cannot be extracted with this button.",
              "how": "Select a file row and click Extract file.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-9"
            },
            {
              "name": "Extract all",
              "what": "Extracts every file and folder in the archive into the Extract to folder. Files are written in order and the progress bar tracks entries finished.",
              "how": "Click Extract all in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-10"
            },
            {
              "name": "Progress bar",
              "what": "Fills from 0 to 100 percent during extract and zip jobs and stays at 100 when the job finishes.",
              "how": "The bar above the status line.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-11"
            },
            {
              "name": "Unsafe path check",
              "what": "An archive entry that would write outside the Extract to folder stops the job with an error. Nothing outside the destination is written.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-12"
            }
          ]
        },
        {
          "name": "Create a ZIP",
          "anchor": "group-create-a-zip",
          "items": [
            {
              "name": "Zip files…",
              "what": "Opens a file picker that accepts several files. The ZIP is written beside the first file with the first file's name, and each file is added at the top level. The new ZIP then opens in the window.",
              "how": "Click Zip files… in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-13"
            },
            {
              "name": "Zip folder…",
              "what": "Opens a folder picker. The ZIP is written beside the folder as <folder name>.zip and the folder contents are added inside a top folder with the folder name.",
              "how": "Click Zip folder… in the toolbar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-14"
            },
            {
              "name": "Compression",
              "what": "Files are deflated with the standard ZIP format from System.IO.Compression. No external tool or paid service is used.",
              "how": "Automatic during zip jobs.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-15"
            },
            {
              "name": "Replacing a ZIP with the same name",
              "what": "Making a ZIP with the same name as an existing file replaces it without a separate warning dialog.",
              "how": "Zip a folder or files again with the same name.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-16"
            }
          ]
        },
        {
          "name": "Status, data and window",
          "anchor": "group-status-data-and-window",
          "items": [
            {
              "name": "Status line",
              "what": "Shows the last action, the entry count when an archive opens, the saved path after an extract and the new ZIP path after a zip job. Errors show here too.",
              "how": "The bottom line of the window.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-17"
            },
            {
              "name": "Data folder and log",
              "what": "nvll Compress writes compress.log to %LOCALAPPDATA%\\nvll\\compress.",
              "how": "Set NVLL_COMPRESS_DATA_DIR to use another data folder for the log.",
              "setting": "NVLL_COMPRESS_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-compress-18"
            },
            {
              "name": "Window controls and shortcuts",
              "what": "Drag the title bar to move the window and double-click it to maximize or restore. Ctrl+O opens an archive. The window is resizable with a minimum size of 680 by 440.",
              "how": "Title bar and keyboard shortcuts.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-19"
            },
            {
              "name": "Dark theme",
              "what": "nvll Compress always uses the dark nvll theme with purple for focus, selection and the caret.",
              "how": "Built in; there is no setting.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-compress-20"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "Zip and unzip files with a progress bar. Browse an archive like a folder, extract one file or all, or make a ZIP.",
          "points": [
            "Zip and unzip",
            "Browse archives",
            "Extract one or all"
          ]
        }
      ],
      "notIncluded": [
        "Only the ZIP format is supported. There are no password-protected ZIPs, no 7z, RAR or tar archives and no compression level control.",
        "There is no delete, rename or add-inside action for entries in an open archive.",
        "Extracted files go under their path inside the archive; there is no option to flatten folders.",
        "Zip jobs overwrite an existing ZIP with the same name without asking."
      ]
    },
    {
      "id": "settings",
      "name": "nvll Settings",
      "shortDescription": "One settings window for the whole shelf. Choose a built-in theme and accent hue with live preview, Continue where you left off, autostart rules, update channel and shortcuts. Every nvll app reads the same shelf.json.",
      "version": "1.1.0",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "settings.html",
      "guide": {
        "firstStart": [
          "Install nvll Settings from the nvll Launcher shelf, or unpack the release ZIP and open nvll-settings.exe.",
          "The window shows Theme, Accent, Update channel, Shortcuts and Portable mode in one place.",
          "Pick the options you want and click Save settings. Theme and accent update immediately, and every nvll app reads the same shelf.json the next time it starts.",
          "The shortcuts open Search and Settings from any app. The portable panel says whether this copy is running from a portable folder."
        ],
        "basicJob": {
          "title": "Set one look for the shelf",
          "steps": [
            "Click Light, Dark or High contrast under Theme, or keep System to follow Windows.",
            "Click Violet, Blue, Green, Amber or Purple under Accent. The selected option shows a dot and the accent colour.",
            "Click Stable or Beta under Update channel.",
            "Check the shortcut boxes: Ctrl+Alt+F opens Search and Ctrl+Alt+Comma opens Settings. Change them if needed, then click Save settings.",
            "The status line says Saved with the chosen theme, accent and channel. The file is %LOCALAPPDATA%\\nvll\\shelf.json, or <portable root>\\data\\shelf.json in portable mode.",
            "For autostart, type app ids separated by commas in Start with launcher, set Sleep after minutes, then click Save settings."
          ]
        },
        "tasks": [
          {
            "title": "Change the theme and accent",
            "steps": [
              "Open nvll Settings and click a Theme option and an Accent option.",
              "Click Save settings. The window repaints at once and the status line confirms the choice.",
              "Start or restart any nvll app: it reads the same theme and accent from shelf.json."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Choose the update channel",
            "steps": [
              "Click Stable or Beta under Update channel.",
              "Click Save settings. The channel is stored in shelf.json for the shelf tools and apps."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Change the shortcuts",
            "steps": [
              "Edit Open Search or Open Settings. Use Ctrl or Alt plus one key, for example Ctrl+Alt+F or Ctrl+Alt+Comma.",
              "Make the two shortcuts different and click Save settings. Search and Settings register the saved shortcut when they start."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Check portable mode",
            "steps": [
              "Look at the Portable mode panel. Off means data lives in %LOCALAPPDATA%\\nvll. On shows the folder that holds the shelf.",
              "To turn it on, copy the apps and data into one folder, add an empty nvll-portable.flag file at its top, and start the apps from that folder. Or set NVLL_PORTABLE_ROOT to the folder."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Turn Continue where you left off on or off",
            "steps": [
              "Open nvll Settings and find Continue where you left off.",
              "Tick it to make nvll Launcher offer to reopen last time's apps and Browser tabs on start. Untick it to start clean on Home.",
              "Click Save settings. You can also change the same option in the launcher Settings card."
            ],
            "anchor": "task-5"
          }
        ]
      },
      "groups": [
        {
          "name": "Appearance and updates",
          "anchor": "group-appearance-and-updates",
          "items": [
            {
              "name": "Theme",
              "what": "System follows Windows. Light and Dark force that look. Ink dark is near-black, Slate dark is blue-grey and Paper light is warm off-white. High contrast uses black, white and yellow. Every theme keeps text and panels readable.",
              "how": "Click a Theme button, look at the live preview, then click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-1"
            },
            {
              "name": "Accent",
              "what": "Violet, Blue, Green, Amber or Purple, or a custom hue from the slider. This sets the single accent colour used for focus, selection and the cursor, with NvAccentText kept readable in each theme.",
              "how": "Click an Accent button or move the Hue slider, then click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-2"
            },
            {
              "name": "Update channel",
              "what": "Stable or Beta. Stored in shelf.json.",
              "how": "Click Stable or Beta and click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-3"
            },
            {
              "name": "User theme file",
              "what": "One text file at <shelf data>\theme.txt holds a user theme. Lines such as theme=contrast and accent=purple override shelf.json.",
              "how": "Create theme.txt in the shelf data folder, write theme= and accent= lines, then start any nvll app.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-4"
            },
            {
              "name": "Accent hue and live preview",
              "what": "The Hue slider picks a custom accent colour from 0 to 359 degrees. The preview card updates at once with panels, a primary button, an accent swatch, accent text and a progress bar.",
              "how": "Move the Accent hue slider. The preview and all open nvll windows update before you save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-5"
            },
            {
              "name": "Reset to nvll default",
              "what": "Restores the nvll look: near-black and grey panels with the dark purple #4A2B6B accent and #A585CB accent text.",
              "how": "Click Reset to nvll default, then click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-6"
            },
            {
              "name": "Continue where you left off",
              "what": "On by default. When on, nvll Launcher offers to reopen the apps and Browser tabs from last time on start. Off starts on Home with no offer.",
              "how": "Tick or untick Continue where you left off, then click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-7"
            }
          ]
        },
        {
          "name": "Shortcuts and portable mode",
          "anchor": "group-shortcuts-and-portable-mode",
          "items": [
            {
              "name": "Search shortcut",
              "what": "Default Ctrl+Alt+F. nvll Search registers this global shortcut at startup.",
              "how": "Edit Open Search and click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-8"
            },
            {
              "name": "Settings shortcut",
              "what": "Default Ctrl+Alt+Comma. nvll Settings registers this global shortcut at startup.",
              "how": "Edit Open Settings and click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-9"
            },
            {
              "name": "Shortcut check",
              "what": "A shortcut needs Ctrl or Alt and one key. The two shortcuts must be different. A bad value shows a plain message and is not saved.",
              "how": "Type an invalid shortcut and click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-10"
            },
            {
              "name": "Portable mode status",
              "what": "Shows On and the shelf folder when running from a folder with nvll-portable.flag or NVLL_PORTABLE_ROOT. Shows Off and the normal data path otherwise.",
              "how": "Read the Portable mode panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-11"
            },
            {
              "name": "Autostart rules",
              "what": "Choose which installed apps start with nvll Launcher and after how many idle minutes they sleep. Use app ids separated by commas and 0 to keep apps awake.",
              "how": "Type app ids in Start with launcher, set Sleep after minutes, then click Save settings.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-settings-12"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.1.0",
          "title": "Built-in themes and accent hue editor.",
          "summary": "nvll Settings adds Ink dark, Slate dark and Paper light themes, a hue slider for the single accent colour, a live preview card, and a reset to the nvll default near-black, grey and purple pair. It also lets you turn Continue where you left off on or off.",
          "points": [
            "Ink dark, Slate dark and Paper light",
            "Accent hue picker with live preview",
            "Reset to nvll default",
            "Continue where you left off switch",
            "High contrast stays readable"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Autostart rules.",
          "summary": "Choose which apps start with the launcher and after how many idle minutes they sleep. The values live in shelf.json and apply to the launcher.",
          "points": [
            "Autostart app list",
            "Idle sleep minutes",
            "Saved in shelf.json"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "Settings adds High contrast and Purple, shows the one-file user theme at theme.txt, and records open and save events for hooks and nvll Today.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "One settings window, one look.",
          "summary": "nvll Settings is a new shelf app with theme, accent, update channel, shortcuts and portable mode status in one window.",
          "points": [
            "Theme and accent",
            "Update channel",
            "Shortcuts",
            "Portable status"
          ]
        }
      ],
      "notIncluded": [
        "No accounts and no cloud sync.",
        "The update channel value is stored for the shelf; it does not download updates by itself.",
        "nvll Settings does not move an installed shelf to a USB stick for you; copy the folder and add the flag file.",
        "Local plugin hooks and user themes never use the network."
      ]
    },
    {
      "id": "home",
      "name": "nvll Home",
      "shortDescription": "A local start page with today's date, Open Tasks, recent files, pinned Notes and one search box that finds across Tasks, Notes, Files and Board.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "home.html",
      "guide": {
        "firstStart": [
          "Install nvll Home from the nvll Launcher shelf, or unpack the release ZIP and open nvll-home.exe.",
          "The top of the window shows today's date and an Open Tasks button.",
          "Below the search box are two panels: Recent files on the left and Pinned Notes on the right.",
          "Everything is local. nvll Home reads the data folders of the other nvll apps and opens files and apps already on this PC."
        ],
        "basicJob": {
          "title": "Find something across your nvll apps",
          "steps": [
            "Click the search box at the top.",
            "Type a word, for example a task name, a note title or text, a file name, or a board card title.",
            "The panels hide and the results list shows matches with a source label: Tasks, Notes, Files or Board.",
            "Double-click a result or select it and press Enter to open it.",
            "Clear the search box to return to Recent files and Pinned Notes."
          ]
        },
        "tasks": [
          {
            "title": "Open nvll Tasks from the start page",
            "steps": [
              "Click Open Tasks at the top right of the window.",
              "nvll Home starts the installed nvll Tasks app from the nvll Launcher apps folder.",
              "If nvll Tasks is not installed, the status line says so. Install it from nvll Launcher first."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Open a recent file",
            "steps": [
              "Look at the Recent files panel on the left.",
              "Double-click a file, or select it and press Enter. Windows opens the file with its default app.",
              "The list shows the newest files with these extensions in Documents, Desktop and Downloads: md, txt, csv, tsv, zip, pdf, epub, log and json."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Open a pinned note",
            "steps": [
              "Pin a note in nvll Notes. Pinned notes appear in the Pinned Notes panel on the right.",
              "Double-click a note, or select it and press Enter, to open the note file.",
              "The panel reads the pinned list from %LOCALAPPDATA%\\nvll\\notes\\.app\\state.json."
            ],
            "anchor": "task-3"
          }
        ]
      },
      "groups": [
        {
          "name": "Start page",
          "anchor": "group-start-page",
          "items": [
            {
              "name": "Today's date",
              "what": "Shows the current weekday, day, month and year, for example Wednesday, 16 December 2026.",
              "how": "Top left of the window, updated each time the app starts.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-1"
            },
            {
              "name": "Open Tasks",
              "what": "Starts nvll Tasks from the installed apps folder (%LOCALAPPDATA%\\nvll\\apps\\nvll-tasks\\<version>). If it is not installed the status line says so.",
              "how": "Click Open Tasks at the top right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-2"
            },
            {
              "name": "Recent files",
              "what": "Lists up to 12 recently changed files (md, txt, csv, tsv, zip, pdf, epub, log, json) found in Documents, Desktop and Downloads, newest first. Double-click or press Enter to open one with its Windows app.",
              "how": "The Recent files panel on the left.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-3"
            },
            {
              "name": "Pinned Notes",
              "what": "Lists notes pinned in nvll Notes with their title and relative path. Double-click or press Enter to open the Markdown file.",
              "how": "The Pinned Notes panel on the right.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-4"
            },
            {
              "name": "Empty panel messages",
              "what": "Shows No recent files found. or No pinned notes. when a panel has nothing to list.",
              "how": "Shown in the middle of an empty panel.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-5"
            }
          ]
        },
        {
          "name": "Search",
          "anchor": "group-search",
          "items": [
            {
              "name": "Search box",
              "what": "One box that searches Tasks, Notes, Files and Board as you type. Results appear after a short pause.",
              "how": "Click the search box at the top and type, or press Ctrl+F to focus it.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-6"
            },
            {
              "name": "Tasks results",
              "what": "Finds tasks in tasks.txt whose text contains the search text. Shows up to 5. Double-click or press Enter to start nvll Tasks.",
              "how": "Type in the search box; results show with the Tasks label.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-7"
            },
            {
              "name": "Notes results",
              "what": "Finds Markdown notes whose title or text contains the search text, with a short snippet around the match. Up to 20 notes are checked from the Notes folder. Double-click to open the note file.",
              "how": "Type in the search box; results show with the Notes label.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-8"
            },
            {
              "name": "Files results",
              "what": "Finds files whose name contains the search text in Documents, Desktop and Downloads up to 3 folders deep. Shows up to 8. Double-click to open the file.",
              "how": "Type in the search box; results show with the Files label.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-9"
            },
            {
              "name": "Board results",
              "what": "Finds cards in nvll Board whose title or text contains the search text. Shows up to 5. Double-click to start nvll Board.",
              "how": "Type in the search box; results show with the Board label.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-10"
            },
            {
              "name": "Result summary",
              "what": "Shows the total count and the count for each source, for example 3 results · Tasks 1 · Notes 1 · Files 1 · Board 0.",
              "how": "Above the results list.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-11"
            },
            {
              "name": "Focus the search box",
              "what": "Moves the cursor to the search box and selects its text.",
              "how": "Press Ctrl+F.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-12"
            }
          ]
        },
        {
          "name": "Data folders and settings",
          "anchor": "group-data-folders-and-settings",
          "items": [
            {
              "name": "Where the data comes from",
              "what": "nvll Home reads %LOCALAPPDATA%\\nvll\\tasks\\tasks.txt, %LOCALAPPDATA%\\nvll\\notes for Markdown notes and .app\\state.json for pins, %LOCALAPPDATA%\\nvll\\board\\board.nvllboard.json for board cards, and Documents, Desktop and Downloads for files.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-13"
            },
            {
              "name": "Change the Tasks folder",
              "what": "Reads tasks.txt from another folder.",
              "how": "Set NVLL_TASKS_DATA_DIR before starting nvll Home.",
              "setting": "NVLL_TASKS_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-home-14"
            },
            {
              "name": "Change the Notes folder",
              "what": "Reads pinned notes and search text from another notes folder.",
              "how": "Set NVLL_NOTES_DATA_DIR before starting nvll Home.",
              "setting": "NVLL_NOTES_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-home-15"
            },
            {
              "name": "Change the Board folder",
              "what": "Reads board cards from another board folder.",
              "how": "Set NVLL_BOARD_DATA_DIR before starting nvll Home.",
              "setting": "NVLL_BOARD_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-home-16"
            },
            {
              "name": "Change the files folders",
              "what": "Searches and lists recent files from the listed folders instead of Documents, Desktop and Downloads.",
              "how": "Set NVLL_HOME_RECENT_DIRS to folder paths separated by semicolons.",
              "setting": "NVLL_HOME_RECENT_DIRS",
              "status": "",
              "note": "",
              "anchor": "fn-home-17"
            },
            {
              "name": "Change the installed apps folder",
              "what": "Looks for installed apps in another apps folder.",
              "how": "Set NVLL_HOME_APPS_DIR or NVLL_LAUNCHER_APPS_DIR.",
              "setting": "NVLL_HOME_APPS_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-home-18"
            },
            {
              "name": "Home data folder and log",
              "what": "nvll Home writes home.log to %LOCALAPPDATA%\\nvll\\home.",
              "how": "Set NVLL_HOME_DATA_DIR to use another data folder.",
              "setting": "NVLL_HOME_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-home-19"
            },
            {
              "name": "Window controls and theme",
              "what": "Drag the title bar to move the window and double-click it to maximize or restore. The window is resizable with a minimum size of 620 by 460. The dark nvll theme is always used.",
              "how": "Title bar and window buttons.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-home-20"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "A local start page with the date, Open Tasks, recent files, pinned Notes and one search box.",
          "points": [
            "Local start page",
            "Recent files",
            "One search"
          ]
        }
      ],
      "notIncluded": [
        "Search looks at file names only, not inside file contents, except for Notes.",
        "Recent files and file search look in Documents, Desktop and Downloads only, up to 3 folders deep, and skip hidden folders.",
        "Pinned Notes opens the Markdown file with its Windows default app; it does not pass the note to a specific Notes window.",
        "There are no accounts, no cloud sync, no widgets, no weather and no web search."
      ]
    },
    {
      "id": "today",
      "name": "nvll Today",
      "shortDescription": "A local timeline of today's activity, a wrapped review of a month or a year from the same data, and one trash with restore for files and notes. It also shows crash note count.",
      "version": "1.0.1",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "today.html",
      "guide": {
        "firstStart": [
          "Install nvll Today from the nvll Launcher shelf, or unpack the ZIP and open nvll-today.exe.",
          "The Today tab lists local events from every nvll app, newest first. Click Refresh to load new lines.",
          "The Wrapped tab shows a review of the current month or year. Click Month or Year to switch.",
          "The Trash tab lists files and notes deleted in nvll apps. Select one and click Restore to put it back."
        ],
        "basicJob": {
          "title": "Review today and restore a deleted item",
          "steps": [
            "Open nvll Today. The Today tab shows today's open, save, theme, delete, restore and crash events.",
            "Click Wrapped and choose Month or Year to see counts, active days and top apps.",
            "Click Trash. Select an item and click Restore. The item returns to its original path and leaves the trash.",
            "All events stay in events.jsonl inside the shelf data folder. Nothing goes on the network."
          ]
        },
        "tasks": [
          {
            "title": "Run a local plugin hook",
            "steps": [
              "Open the shelf data folder and create a plugins folder.",
              "Put a .ps1, .cmd, .bat or .exe file in plugins. It runs on each event with NVLL_EVENT_APP, NVLL_EVENT_ACTION and NVLL_EVENT_DETAIL.",
              "Open or save in any nvll app, then check hooks.log in the plugins folder."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Try one trash",
            "steps": [
              "In nvll Files select a file and press Delete, or delete a note in nvll Notes.",
              "Open nvll Today and click Trash. The item is listed with its original path and app.",
              "Select it and click Restore. It goes back to its original folder."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Use a user theme text file",
            "steps": [
              "Create theme.txt in the shelf data folder.",
              "Add lines such as theme=contrast and accent=purple.",
              "Start any nvll app. The text file overrides shelf.json."
            ],
            "anchor": "task-3"
          }
        ]
      },
      "groups": [
        {
          "name": "Today and Wrapped",
          "anchor": "group-today-and-wrapped",
          "items": [
            {
              "name": "Today timeline",
              "what": "A local list of events recorded by every nvll app: open, close, save, theme, delete, restore and crash.",
              "how": "Open the Today tab and click Refresh.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-today-1"
            },
            {
              "name": "Wrapped review",
              "what": "Counts for a month or a year from the same events.jsonl data: active days, top apps, saves, deletes, restores and crash notes.",
              "how": "Open the Wrapped tab and click Month or Year.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-today-2"
            }
          ]
        },
        {
          "name": "Trash, hooks and crash notes",
          "anchor": "group-trash-hooks-and-crash-notes",
          "items": [
            {
              "name": "One trash",
              "what": "Files deleted in nvll Files and notes deleted in nvll Notes move to one trash folder. Restore puts them back.",
              "how": "Open the Trash tab, select an item and click Restore.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-today-3"
            },
            {
              "name": "Local plugin hooks",
              "what": "Small .ps1, .cmd, .bat or .exe scripts in the plugins folder run on each app event. No network is used.",
              "how": "Create the plugins folder, add a script, then open or save in an nvll app.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-today-4"
            },
            {
              "name": "Local crash notes",
              "what": "Each app writes a short text report to the crash-notes folder when it fails.",
              "how": "Open the crash-notes folder in the shelf data folder after a failure.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-today-5"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.1",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "Today, wrapped review and one trash.",
          "summary": "nvll Today is a new shelf app with a local activity timeline, a month or year wrapped review and one trash with restore.",
          "points": [
            "Today timeline",
            "Wrapped month and year",
            "One trash with restore",
            "Crash note count"
          ]
        }
      ],
      "notIncluded": [
        "No network calls from plugin hooks.",
        "No cloud sync or accounts."
      ]
    },
    {
      "id": "journal",
      "name": "nvll Journal",
      "shortDescription": "One page per day with a mood pick, quick capture line, notes, search across all days and a calendar. Saved as plain Markdown files.",
      "version": "1.0.3",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "journal.html",
      "guide": {
        "firstStart": [
          "Install nvll Journal from the nvll Launcher shelf, or unpack the release ZIP and open nvll-journal.exe.",
          "The app opens on today's date with a calendar on the left and the day page on the right.",
          "Each day is one plain Markdown file in %LOCALAPPDATA%\\nvll\\journal named yyyy-MM-dd.md, for example 2026-12-16.md.",
          "Type in the quick capture box or the notes box. Mood buttons sit above them."
        ],
        "basicJob": {
          "title": "Write today's page with a mood and a quick line",
          "steps": [
            "Click a mood button, for example Good. The button turns purple to show it is picked. Click it again to clear the mood.",
            "Click the Quick capture line box, type a short line and press Enter or click Add. The line appears above the notes box.",
            "Click in the Notes box and write the day. The page saves by itself shortly after you stop typing.",
            "Click Save to write the page at once. The status bar shows the date and the file path shows in the bottom right.",
            "Click a day in the calendar, or Previous day and Next day, to move to another page."
          ]
        },
        "tasks": [
          {
            "title": "Jump to a day with the calendar",
            "steps": [
              "Use the ‹ and › buttons beside the month name to move back or forward one month.",
              "Click a day number in the calendar. The page for that date loads.",
              "Days with bold numbers already have a saved journal file.",
              "Click Today to return to the current date, or use Previous day and Next day to step one day."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Search across all days",
            "steps": [
              "Type a word in the Search journal box at the left.",
              "Every Markdown journal file is searched without case. The line above the results counts the days matched.",
              "Click a result to jump to that day's page.",
              "Clear the search box to empty the results."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Read or back up a day as Markdown",
            "steps": [
              "Open %LOCALAPPDATA%\\nvll\\journal in any text editor or nvll Notes.",
              "Each day is a file named yyyy-MM-dd.md with a heading, a Mood line, a Quick capture list and a Notes section.",
              "Edit or copy the file like any plain text file. nvll Journal reads the file when you open that day."
            ],
            "anchor": "task-3"
          }
        ]
      },
      "groups": [
        {
          "name": "Day page",
          "anchor": "group-day-page",
          "items": [
            {
              "name": "Day heading",
              "what": "Shows the selected date in full, for example Wednesday, 16 December 2026.",
              "how": "Top bar, centre left.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-1"
            },
            {
              "name": "Previous day",
              "what": "Saves the current page if needed and opens the day before.",
              "how": "Click ‹ in the top bar, or use Previous day.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-2"
            },
            {
              "name": "Next day",
              "what": "Saves the current page if needed and opens the day after.",
              "how": "Click › in the top bar, or use Next day.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-3"
            },
            {
              "name": "Today",
              "what": "Opens today's page and shows today's month in the calendar.",
              "how": "Click Today in the top bar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-4"
            },
            {
              "name": "Notes box",
              "what": "The main text area for the day. Text is saved to the Markdown Notes section after a short pause and on Save.",
              "how": "Click in the Notes box and type.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-5"
            },
            {
              "name": "Save",
              "what": "Writes the current day to its Markdown file at once. The status bar shows the saved date.",
              "how": "Click Save in the top bar, or press Ctrl+S.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-6"
            },
            {
              "name": "Autosave",
              "what": "Mood picks, quick lines and notes save by themselves about a second after the change. Changing day or closing the window saves any pending change first.",
              "how": "Automatic.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-7"
            }
          ]
        },
        {
          "name": "Mood and quick capture",
          "anchor": "group-mood-and-quick-capture",
          "items": [
            {
              "name": "Mood pick",
              "what": "Five buttons: Very low, Low, Neutral, Good and Great. The picked mood is highlighted with purple and saved as the Mood line in the Markdown file. Click the picked mood again to clear it.",
              "how": "Click a Mood button above Quick capture.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-8"
            },
            {
              "name": "Quick capture line",
              "what": "A single line box for a short note. Press Enter or click Add to add the line to the day's Quick capture list and clear the box.",
              "how": "Click the Quick capture line box, type, then press Enter or click Add.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-9"
            },
            {
              "name": "Quick capture list",
              "what": "Shows the quick lines added to this day as bullets. They are saved as a Markdown list under Quick capture.",
              "how": "Below the Quick capture box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-10"
            }
          ]
        },
        {
          "name": "Calendar",
          "anchor": "group-calendar",
          "items": [
            {
              "name": "Month label",
              "what": "Shows the month and year in the calendar, for example December 2026.",
              "how": "Above the calendar grid.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-11"
            },
            {
              "name": "Previous month and Next month",
              "what": "Moves the calendar one month back or forward without changing the open day.",
              "how": "Click ‹ or › beside the month label.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-12"
            },
            {
              "name": "Day button",
              "what": "Loads that day's page and moves the calendar month to it if needed. The selected day has a purple background and today's number is purple text. Days with a saved file are bold.",
              "how": "Click a day number in the calendar.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-13"
            }
          ]
        },
        {
          "name": "Search",
          "anchor": "group-search",
          "items": [
            {
              "name": "Search journal",
              "what": "Searches the text of every yyyy-MM-dd.md file in the journal folder as you type, without case.",
              "how": "Type in the Search journal box at the left.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-14"
            },
            {
              "name": "Search count",
              "what": "Shows 1 day matched or N days matched above the results.",
              "how": "Shown under the Search journal box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-15"
            },
            {
              "name": "Search results",
              "what": "Lists each matching day as yyyy-MM-dd with a short snippet around the match, newest day first. Click a result to open that day.",
              "how": "The list under the search box.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-16"
            }
          ]
        },
        {
          "name": "Files, data and window",
          "anchor": "group-files-data-and-window",
          "items": [
            {
              "name": "Markdown file format",
              "what": "Each day is yyyy-MM-dd.md in UTF-8: a level-1 heading with the date, a Mood line, a Quick capture section with bullet lines, and a Notes section with the notes text.",
              "how": "Open %LOCALAPPDATA%\\nvll\\journal\\yyyy-MM-dd.md in any text editor.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-17"
            },
            {
              "name": "Load a day",
              "what": "Reads that day's file when the day opens. Missing files open as an empty page and are only written after you change something or click Save.",
              "how": "Automatic when you pick a day.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-18"
            },
            {
              "name": "Data folder and log",
              "what": "Journal files and journal.log live in %LOCALAPPDATA%\\nvll\\journal.",
              "how": "Set NVLL_JOURNAL_DATA_DIR to use another folder for days and the log.",
              "setting": "NVLL_JOURNAL_DATA_DIR",
              "status": "",
              "note": "",
              "anchor": "fn-journal-19"
            },
            {
              "name": "Window controls and theme",
              "what": "Drag the title bar to move the window and double-click it to maximize or restore. The window is resizable with a minimum size of 700 by 480. The dark nvll theme is always used.",
              "how": "Title bar and window buttons.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-journal-20"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Shelf hooks, trash, theme packs and crash notes.",
          "summary": "This build records open, close and save events, runs local plugin hooks, sends file deletions to one trash, supports high contrast, purple and a theme.txt user theme, and writes local crash notes on failure.",
          "points": [
            "Local plugin hooks",
            "Today and Wrapped data",
            "One trash with restore",
            "High contrast and purple",
            "User theme text file",
            "Local crash notes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Shared shelf look and portable folder.",
          "summary": "This build reads the shared nvll Settings theme and accent from shelf.json and keeps its data inside a portable folder when nvll-portable.flag is present.",
          "points": [
            "Shared theme and accent",
            "Shared settings window",
            "Portable folder"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "First release on the shelf.",
          "summary": "One page per day with a mood pick, quick capture, notes, search and a calendar. Each day saves as a plain Markdown file.",
          "points": [
            "One page per day",
            "Mood and notes",
            "Plain Markdown"
          ]
        }
      ],
      "notIncluded": [
        "There is no delete-day button, no tags, no attachments and no encryption. Day files are plain Markdown in the journal folder.",
        "Search is plain case-insensitive text matching on each file; it does not rank results or search inside other apps.",
        "Mood is one choice for the day. The five moods are fixed.",
        "Quick capture lines cannot be edited or removed in the window; edit the Markdown file to change them."
      ]
    },
    {
      "id": "phone",
      "name": "nvll Phone",
      "shortDescription": "Phone link over Bluetooth Classic RFCOMM or local Wi-Fi. A clear What to share list sends only ticked settings and app data, refuses the rest with plain reasons, shows connection state and a transfer log, and keeps the local web shelf and QR handoff. The Android app has Home, Browser and Apps tabs, and its Browser tab keeps a built-in browser on the phone.",
      "version": "1.1.0",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "phone.html",
      "guide": {
        "firstStart": [
          "Install nvll Phone from the nvll Launcher shelf, or unpack the release ZIP and open nvll-phone.exe.",
          "Pair your phone with the PC in Windows Bluetooth settings, then open nvll Phone. It starts a Bluetooth RFCOMM link and shows the paired phones from Windows.",
          "Open the nvll Computer app on the phone. It has three tabs: Home, Browser and Apps. Allow Bluetooth and Nearby devices, choose the paired PC from nvll Computer, and tick what to share on both sides.",
          "Or use the Wi-Fi fallback: scan the QR code, open the local address in the phone browser, and pick Files, Notes, Browser or Transfer.",
          "Everything stays on A6 and the local link. There is no account and no cloud."
        ],
        "basicJob": {
          "title": "Share chosen settings and app data with the phone",
          "steps": [
            "Pair the phone in Windows Bluetooth settings. Open nvll Phone on A6. The Bluetooth link shows Waiting for the phone.",
            "Open the nvll app on the phone and choose nvll Computer. Allow Bluetooth and Nearby devices, then choose the paired PC.",
            "Read What to share. Settings covers theme, shortcuts and shelf layout. Each app data row has its own tick box for nvll Notes, Tasks, Journal, Sites, Tables and Read.",
            "Tick only the items you want on both sides, then choose Send and receive selected on A6.",
            "Read the transfer log for what was sent, received or refused. Unticked items are refused as not selected, unnecessary app data as not needed for this app, and unknown data as unsupported data."
          ]
        },
        "tasks": [
          {
            "title": "Send a file from A6 to the phone",
            "steps": [
              "Click Add file to share on A6 and pick a file.",
              "Click File QR or choose the file on the phone Files page.",
              "The phone downloads the file."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Send a file from the phone to A6",
            "steps": [
              "Open Files or Transfer in the phone browser.",
              "Choose a file and tap Send to A6.",
              "The file appears under RECEIVED ON A6 in nvll Phone."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Hand off a link with a QR code",
            "steps": [
              "Type a title and link on A6 and click Save link.",
              "Click Link QR.",
              "Scan the QR code on the phone; the phone browser opens the shared link."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Use the Wi-Fi QR fallback",
            "steps": [
              "Use this when the phone cannot pair over Bluetooth. The local web shelf starts with nvll Phone on a free port.",
              "Scan the QR code with the phone camera, or type the address in the phone browser.",
              "Pick Files, Notes, Browser or Transfer. The local web shelf works the same as before. You can also paste the local address into the Browser tab of nvll Computer on the phone."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Refuse or stop a share",
            "steps": [
              "Before a transfer, leave the tick box off for any item you do not want. The transfer list on A6 is fixed when you choose Send and receive selected.",
              "Any item that is not in the ticked list is refused with the reason not selected.",
              "App data that is not needed for phone share, such as Browser, Video or Terminal, is refused with not needed for this app.",
              "Unknown or malformed data is refused with unsupported data. The transfer log shows every refusal."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Use the Home, Browser and Apps tabs on the phone",
            "steps": [
              "Open nvll Computer on the phone. Home shows the clock, date and greeting, with the connect, Notes and Files tiles below.",
              "Tap Browser at the bottom. It is the phone's own built-in browser with an address bar, Back, Forward, Reload and Home.",
              "Type an address or paste the local shelf address from the QR code, then tap Go. Use Back and Forward to move through pages.",
              "Tap Apps at the bottom to see every phone app in one list, with no separate group. Tap an app to open it."
            ],
            "anchor": "task-6"
          }
        ]
      },
      "groups": [
        {
          "name": "Bluetooth link and chosen data share",
          "anchor": "group-bluetooth-link-and-chosen-data-share",
          "items": [
            {
              "name": "Bluetooth RFCOMM link",
              "what": "nvll Phone listens on Windows Bluetooth sockets with a Classic RFCOMM serial service. It shows the connection state and the connected phone name. The nvll Computer app on Android connects with the same service UUID.",
              "how": "Start nvll Phone. Pair the phone in Windows Bluetooth settings, then open nvll Computer on the phone and choose the paired PC.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-1"
            },
            {
              "name": "Paired phones",
              "what": "Lists the paired Bluetooth devices from Windows. Open Bluetooth settings opens the Windows pairing page. Refresh paired phones reads the list again.",
              "how": "Read Paired phones in the Bluetooth link card, or choose Refresh paired phones.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-2"
            },
            {
              "name": "What to share",
              "what": "One clear list before any transfer. Settings covers theme, shortcuts and shelf layout. Each app data row is its own tick box: nvll Notes, nvll Tasks, nvll Journal, nvll Sites, nvll Tables and nvll Read. Each row shows its file count and size.",
              "how": "Tick the rows in What to share on A6 and on the phone, then choose Send and receive selected.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-3"
            },
            {
              "name": "Refusal reasons",
              "what": "Only ticked data is sent or accepted. Unticked compatible data is refused as not selected. App data that is not needed for phone share, such as Browser, Video, Terminal, logs or caches, is refused as not needed for this app. Unknown or malformed data is refused as unsupported data.",
              "how": "Send or request an item that is not ticked and read the transfer log.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-4"
            },
            {
              "name": "Transfer log",
              "what": "A short on-screen log lists what was sent, what was received and what was refused with its plain reason. It also records phone receipts and the end of the transfer. Lines are saved to transfer-log.txt in the phone data folder.",
              "how": "Read Transfer log under the Bluetooth link card after a transfer.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-5"
            },
            {
              "name": "Settings and app data format",
              "what": "Settings sends shelf.json, theme.txt when present, launcher settings and the saved launcher layout. App data sends small text and data files from each app data folder. Logs, caches, trash and files over the size limit are left out.",
              "how": "Tick Settings or an app row, transfer, then check the app data folder of the other device.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-6"
            },
            {
              "name": "Wi-Fi QR fallback",
              "what": "The local web shelf on a free port, with a QR code and Files, Notes, Browser and Transfer, stays available for phones that cannot pair over Bluetooth. The web page uses the nvll black, grey and purple palette.",
              "how": "Scan the QR code or type the address from the Wi-Fi fallback card into the phone browser.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-7"
            },
            {
              "name": "Android app",
              "what": "nvll Computer for Android is a small native launcher app with a shelf for nvll Computer, nvll Notes and nvll Files. It has three tabs at the bottom: Home, Browser and Apps. Home shows the clock, date and greeting. Browser keeps a built-in WebView browser on the phone. Apps is one list of every phone app. nvll Computer asks for the normal Bluetooth permissions, asks to turn Bluetooth on, lists paired devices and connects to the PC. It shows what came in and what was refused. Version 0.1.0 is an early debug build, and it has only been tested on an emulator so far.",
              "how": "Download nvll-0.1.0-debug.apk from the nvll site and open it on the phone, or build from apps/phone/android. Allow installs from the browser when Android asks.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-8"
            }
          ]
        },
        {
          "name": "nvll Computer on Android",
          "anchor": "group-nvll-computer-on-android",
          "items": [
            {
              "name": "Home, Browser and Apps tabs",
              "what": "The nvll Computer app on Android has three tabs along the bottom: Home, Browser and Apps. Home shows the clock, date and greeting plus the connect and shelf shortcuts. Browser keeps the phone's own built-in browser. Apps is one list of all phone apps. On computer, nvll Browser is a normal downloadable app from the nvll Launcher shelf.",
              "how": "Open nvll Computer on the phone, then tap Home, Browser or Apps at the bottom.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-9"
            },
            {
              "name": "Browser tab (built-in on the phone)",
              "what": "The Browser tab uses an Android WebView to show web pages. It has an address bar with Go, Back, Forward, Reload and Home, and keeps history for Back and Forward. The phone keeps this built-in browser; the computer build of nvll Browser is a separate app.",
              "how": "Tap Browser, type an address or paste the local shelf address, then tap Go.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-10"
            },
            {
              "name": "One Apps list",
              "what": "The Apps tab shows every phone app in one list with its shared monochrome icon and a short description. There is no separate group or heading.",
              "how": "Tap Apps at the bottom, then tap an app to open it.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-11"
            }
          ]
        },
        {
          "name": "Phone shelf in the browser",
          "anchor": "group-phone-shelf-in-the-browser",
          "items": [
            {
              "name": "Files",
              "what": "Lists files shared from A6 for download and has a form to send a file from the phone to A6.",
              "how": "Open the address from the QR code, then tap Files.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-12"
            },
            {
              "name": "Notes",
              "what": "Reads .md notes in the phone data notes folder and adds notes from the phone.",
              "how": "Tap Notes, then pick a note or type a title and text and save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-13"
            },
            {
              "name": "Browser",
              "what": "Shows links shared from A6 and adds a link from the phone. Tapping a link opens it in the phone browser.",
              "how": "Tap Browser, then open a link or fill the link form.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-14"
            },
            {
              "name": "Transfer",
              "what": "One page to send a file or link to A6 and see files received from the phone.",
              "how": "Tap Transfer, choose a file, or type a link, then send.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-15"
            }
          ]
        },
        {
          "name": "Code handoff on A6",
          "anchor": "group-code-handoff-on-a6",
          "items": [
            {
              "name": "Local address and QR",
              "what": "Shows the local-network address with a random path token and a QR code made offline by nvll Phone.",
              "how": "Click Home QR or copy the address into the phone browser.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-16"
            },
            {
              "name": "File QR and Link QR",
              "what": "File QR encodes a short item link that downloads a shared file; Link QR encodes a short go link that redirects to a saved link.",
              "how": "Share a file or save a link, then click File QR or Link QR and scan it on the phone.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-17"
            },
            {
              "name": "No account, local only",
              "what": "The tiny HTTP server listens only for the random token path. Data stays in the phone data folder on A6; no cloud or account is used.",
              "how": "Use it on the same Wi-Fi or local network as A6.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-18"
            }
          ]
        },
        {
          "name": "Local data",
          "anchor": "group-local-data",
          "items": [
            {
              "name": "Phone data folder",
              "what": "share holds files for the phone, inbox holds files from the phone, notes holds .md notes and links.json holds shared links.",
              "how": "Open the nvll phone data folder under %LOCALAPPDATA%\\nvll\\phone or the portable data\\phone folder.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-19"
            },
            {
              "name": "Plugin events and crash notes",
              "what": "nvll Phone writes local events for plugin hooks on open, close, share, upload, note and link, and saves a short crash note on failure.",
              "how": "Add a script in the plugins folder or open nvll Today.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-20"
            },
            {
              "name": "Transfer log file",
              "what": "transfer-log.txt in the phone data folder keeps the lines shown in the on-screen transfer log.",
              "how": "Open %LOCALAPPDATA%\\\\nvll\\\\profiles\\\\<profile-id>\\\\data\\\\phone\\\\transfer-log.txt, or the profile phone data folder in a portable copy.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-phone-21"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-17",
          "version": "1.1.0",
          "title": "Bluetooth phone link and chosen data share.",
          "summary": "nvll Phone pairs over Bluetooth Classic RFCOMM or the existing Wi-Fi QR fallback. A What to share list sends only ticked settings and app data, refuses the rest with a plain reason, and shows connection state and a transfer log. The Android app has Home, Browser and Apps tabs; its Browser tab keeps a built-in browser and Apps is one list.",
          "points": [
            "Bluetooth Classic RFCOMM link with Windows Bluetooth sockets",
            "Paired phone list and connection state",
            "What to share with Settings and six app data tick boxes",
            "Refusals: not selected, not needed for this app, unsupported data",
            "Transfer log of sent, received and refused items",
            "Wi-Fi QR local web shelf kept working",
            "Android app tabs: Home, Browser and Apps with one app list"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "1.0.3",
          "title": "Shared icon, window memory and theme support.",
          "summary": "This release uses the shared monochrome app glyph, reopens at the last window size, position and monitor, and follows the built-in themes and accent hue from the shared settings file.",
          "points": [
            "Shared monochrome app icon",
            "Window size, position and monitor memory",
            "Follows built-in themes and accent hue"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.2",
          "title": "Uses the local network address with a gateway.",
          "summary": "The phone address prefers the active network adapter with a gateway, so the QR code points at the Wi-Fi or LAN address of A6.",
          "points": [
            "LAN address with gateway",
            "Phone browser shelf",
            "QR code handoff"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.1",
          "title": "Phone window opens cleanly.",
          "summary": "Uses the shared shelf button style so the phone companion window opens on the installed copy.",
          "points": [
            "Shared shelf button style",
            "Files and notes both ways",
            "QR code handoff"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "1.0.0",
          "title": "Phone companion and code handoff.",
          "summary": "A local phone shelf in the browser with Files, Notes, Browser and Transfer, plus an offline QR code on A6 for a shared file or link.",
          "points": [
            "Local phone browser shelf",
            "Files and notes both ways",
            "QR code handoff",
            "No account or cloud"
          ]
        }
      ],
      "notIncluded": [
        "A public iOS download. iOS is in progress; the site shows a Work in progress notice and no download link.",
        "A release-signed Android build or automatic Android updates. Android 0.1.0 is a debug-signed APK and has only been tested on an emulator.",
        "Cloud sync, remote access outside the local network and accounts.",
        "Full editing of shelf files on the phone; Files downloads and uploads whole files."
      ]
    },
    {
      "id": "sites",
      "name": "nvll Sites",
      "shortDescription": "A shelf of saved sites. Add a name, URL and optional glyph or letter, then click a tile to open the site in nvll Browser in a clean frame. Keep offline saves the title, text and links for use with no network.",
      "version": "1.2.0",
      "size": "66.3 MB",
      "sizeKind": "ZIP",
      "platform": "Windows x64",
      "href": "sites.html",
      "guide": {
        "firstStart": [
          "Install nvll Sites and nvll Browser from the nvll Launcher shelf, or unpack the release ZIP and open nvll-sites.exe.",
          "Choose Add a site and type a name, a URL and an optional glyph or letter.",
          "Choose Save. The site appears as a tile on the Sites shelf.",
          "Click a tile to open the site in nvll Browser in a clean frame with no browser bars.",
          "Choose Back to Sites in the top bar of nvll Browser to return to the Sites shelf.",
          "Choose Keep offline on a tile to keep a local copy of its title, text and links. With no network the tile opens in nvll Browser with an Offline copy badge."
        ],
        "basicJob": {
          "title": "Save a site and open it in its own clean frame",
          "steps": [
            "Install nvll Browser from the nvll Launcher shelf, then open nvll Sites from the shelf.",
            "Choose Add a site.",
            "Type the site name, the full URL and a short glyph or letter.",
            "Choose Save. The tile appears on the Sites shelf.",
            "Click the tile. nvll Browser opens the site in a clean frame with no browser bars.",
            "Choose Back to Sites in the top bar of nvll Browser to return to the shelf."
          ]
        },
        "tasks": [
          {
            "title": "Change or remove a saved site",
            "steps": [
              "Open nvll Sites.",
              "Click the tile menu on the site tile.",
              "Choose Edit or Remove."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Find the sites file",
            "steps": [
              "nvll Sites stores every saved site in one simple file named sites.json in the nvll data folder."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Keep a saved site offline",
            "steps": [
              "Open nvll Sites.",
              "Choose Keep offline on the saved site tile. nvll saves the title, text and links locally and the tile shows Offline copy.",
              "With no network, click the tile. The site opens in nvll Browser in a clean frame with an Offline copy badge.",
              "Choose Remove offline on the tile to delete the local copy, or use Settings → Offline shelf."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Find the saved sites file",
            "steps": [
              "nvll Sites stores every saved site in one simple file named sites.json in the current profile data folder.",
              "For the Default profile the file is %LOCALAPPDATA%\\nvll\\profiles\\default\\data\\sites\\sites.json.",
              "Each profile has its own sites list. Switch profile in the launcher to use it."
            ],
            "anchor": "task-4"
          }
        ]
      },
      "groups": [
        {
          "name": "Sites shelf",
          "anchor": "group-sites-shelf",
          "items": [
            {
              "name": "Saved site tiles",
              "what": "Each saved site shows as a tile with its glyph or letter, name and address. A tile with a kept copy also shows Offline copy.",
              "how": "Open nvll Sites.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-sites-1"
            },
            {
              "name": "Add a site",
              "what": "Takes a name, a URL and an optional small glyph or letter.",
              "how": "Choose Add a site, fill the boxes and choose Save.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-sites-2"
            },
            {
              "name": "Open in a clean frame",
              "what": "Clicking a tile opens the site in nvll Browser, the downloadable shelf app, in a clean frame with no browser bars. A small bar in nvll Browser shows the site name, an Offline copy badge when the copy is used, and Back to Sites.",
              "how": "Click a site tile, then choose Back to Sites in nvll Browser to return.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-sites-3"
            },
            {
              "name": "Keep offline",
              "what": "Saves the site page title, text and links locally for use with no network. Distant images, scripts and logins are not saved. With no network the tile opens in nvll Browser in a clean frame with an Offline copy badge. When online, the tile opens live. Choose Remove offline to delete the kept copy.",
              "how": "Click Keep offline on the site tile. Click Remove offline to delete the copy.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-sites-4"
            },
            {
              "name": "One simple file",
              "what": "Sites are stored in sites.json in the current profile data folder. Offline copies are stored in the browser offline folder of the same profile, shared with nvll Browser.",
              "how": "Open %LOCALAPPDATA%\\nvll\\profiles\\default\\data\\sites\\sites.json for the Default profile.",
              "setting": "",
              "status": "",
              "note": "",
              "anchor": "fn-sites-5"
            }
          ]
        }
      ],
      "history": [
        {
          "date": "2026-12-18",
          "version": "1.2.0",
          "title": "Opens saved sites in nvll Browser.",
          "summary": "A saved site tile now opens the site in nvll Browser, the downloadable shelf app, in a clean frame. It no longer relies on a browser inside nvll Launcher.",
          "points": [
            "Site tiles open nvll Browser in a clean frame",
            "Clean frame bar with site name, Offline copy badge and Back to Sites",
            "Offline copies open in nvll Browser with an Offline copy badge",
            "nvll Browser installs from the nvll Launcher shelf like other apps"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "1.1.0",
          "title": "Keep saved sites offline.",
          "summary": "Each saved site tile has a Keep offline button. It saves the page title, text and links locally, shows an Offline copy mark on the tile and opens with an Offline copy badge when the PC has no network.",
          "points": [
            "Keep offline and Remove offline buttons on each site tile",
            "Offline copy mark on kept tiles",
            "Offline copy badge in nvll Browser with no network",
            "Live open when online",
            "Offline list with size and Remove in launcher Settings"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "1.0.0",
          "title": "The first Sites shelf.",
          "summary": "nvll Sites saves a list of sites as tiles and opens each one in nvll Browser in a clean frame.",
          "points": [
            "Saved site tiles",
            "Add a site with name, URL and glyph",
            "Clean frame with Back to Sites",
            "One sites.json file"
          ]
        }
      ],
      "notIncluded": []
    },
    {
      "id": "os",
      "name": "nvll OS",
      "shortDescription": "A small x86-64 operating system that boots a machine itself. It has its own UEFI loader, kernel, desktop, file system, network stack and updater, written almost entirely in .nvl. This page covers install, first boot, desktop use, settings, apps, extensions, safe updates, known limits and every release from 0.1.0 to 0.3.78.",
      "version": "0.3.78",
      "size": "9.6 MB",
      "sizeKind": "ISO",
      "platform": "x86-64 UEFI",
      "href": "os.html",
      "guide": {
        "firstStart": [
          "Download nvll-os-0.3.78.iso from the nvll OS section of this site, or use the download link at the top of this page. Check its SHA-256 if you want to confirm the file.",
          "Make a virtual machine with UEFI firmware (EFI), at least 256 MB RAM and a 64 MB or larger disk. Put the ISO in the optical drive.",
          "Start the virtual machine. A fresh boot opens the Launcher as the only window, or the Home window when Settings, Display has Open Home at boot on. Close the window or use Launcher Apps to open an app; the desktop with icons and the task bar is behind it.",
          "To keep files and updates, open Terminal and type install. Read the disk name it shows, then type install yes.",
          "Detach the ISO from the optical drive and boot the virtual machine again. It now starts from the disk and keeps files across reboots."
        ],
        "basicJob": {
          "title": "Boot the desktop and open an app",
          "steps": [
            "Start nvll OS from the ISO or from an installed disk. A fresh boot opens the Launcher as the only window. The desktop opens on the target 1024x768 display when the firmware lists it.",
            "Close the Launcher window, or open an app from its Apps tab. The desktop behind it has icons, the task bar along the bottom and the nvll button at the left.",
            "Click the nvll button or press F10 to open the start menu.",
            "Use Up and Down to pick an app, then press Enter or Space. Files, Editor, Terminal, Settings and other installed apps are in the list.",
            "To open a second window of Files, Editor, Notes, Terminal, Browser or an installed extension, use New window in the start menu or desktop right-click menu, Shift+click its desktop icon, or open it again from Launcher. The task bar gives each window its own button and number (Files 2, Editor 2).",
            "Drag a title bar to move a window. Drag an edge or corner to resize it. Use the title buttons to minimise, maximise or restore, and close.",
            "Drag a window to the left or right edge to snap it to half the screen, to a corner for a quarter, or to the top edge to maximise. Drag it away from the edge to restore its previous size. A grey and purple outline previews the target before release.",
            "Press Win+Left or Win+Right to snap the focused window to a half, Win+Up to maximise it (or move a half to the top quarter on that side), Win+Down to restore it or minimise it, and Win+Left/Right then Win+Up/Down for corners.",
            "Press Win+Shift+Left or Win+Shift+Right to switch desktop and Win+Shift+Up to add a desktop. The task bar pager shows numbered desktops and +; the current desktop has the purple selection. Each desktop keeps its own windows, and switching away from an empty extra desktop removes it.",
            "Right-click empty desktop for New folder, New window, Settings, Display 150%/100%, Wallpaper and About."
          ]
        },
        "tasks": [
          {
            "title": "Get the ISO and read the update manifest",
            "steps": [
              "Open the nvll OS section of this site, or open docs/os.html and use the Download ISO link.",
              "Compare the SHA-256 of the file with the value printed on the site and in os/stable-os.json.",
              "The updater reads https://sushiboii2.github.io/Nvll/os/stable-os.json over HTTPS to find the latest version, size, URL and SHA-256."
            ],
            "anchor": "task-1"
          },
          {
            "title": "Install nvll OS to a disk",
            "steps": [
              "Add a 64 MB or larger disk to the virtual machine as the IDE primary master, and boot the ISO.",
              "Open Terminal, type install and read the disk name and size it shows.",
              "Type install yes. The installer writes a GPT, an EFI system partition and an nvlfs file system, and rewrites the whole disk.",
              "Shut down the virtual machine, detach the ISO and start again. The disk boots on its own and keeps files and updates."
            ],
            "anchor": "task-2"
          },
          {
            "title": "Use the desktop from the keyboard",
            "steps": [
              "Press F10 to open the start menu. Use Up and Down, then Enter or Space to open the selected row. Esc closes the menu.",
              "Press Alt+Tab to cycle through open windows. Press Alt+F4 to close the focused window.",
              "Press Win+Left or Win+Right to snap the focused window to a half, Win+Up to maximise it, Win+Down to restore or minimise it, and Win+Left/Right then Win+Up/Down for corners.",
              "Press F6 to move focus to the task bar. Left and Right move between the nvll button and the window buttons. Enter or Space presses the button, and Esc leaves the task bar.",
              "In the start menu, the Display row switches between 150% and 100%.",
              "Press Ctrl+Shift+Esc to open Task Manager or bring it to the front."
            ],
            "anchor": "task-3"
          },
          {
            "title": "Change display scale, wallpaper and time",
            "steps": [
              "Open Settings from the desktop icon, the start menu, the task bar Settings button or by clicking the tray clock.",
              "On Display, click 100%, 125% or 150%. At 125% a 1024x768 screen becomes an 820x615 logical screen with an 820x579 desktop above the task bar; at 150% it becomes a 682x512 logical screen with a 682x476 desktop. Back at 100%, windows return to their saved rectangles; switching between 125% and 150% keeps the saved 100% rectangles. Snapped windows use the desktop above the task bar at every scale.",
              "On Time, choose a Time zone and a Daylight saving rule. Click Sync time now to ask pool.ntp.org over UDP 123. A good reply shows time sync ok and saves UTC to the CMOS clock; a failure shows time sync failed and keeps the current time.",
              "On Display, click Wallpaper, or open nvll Wallpaper from the Start menu, the desktop right-click menu or Win+K Wallpaper. Pick Default, Solid, Grid, Diagonals, Rings or Stars, or draw your own in grey and click Apply. The choice and custom drawing save to /settings.txt and /wallpaper/wallpaper.bmp and stay after reboot."
            ],
            "anchor": "task-4"
          },
          {
            "title": "Install or remove an extension",
            "steps": [
              "Open nvll Launcher from its desktop icon, start menu row or task bar button; on a fresh boot it is already open.",
              "Home opens first; click Apps or press F2 to see one list of every built-in app except Launcher itself, including nvll Wallpaper, plus all six extensions (18 entries). The footer shows 12 built-in apps plus installed extensions.",
              "Select an uninstalled extension such as nvll Tasks with the arrow keys and press Enter or click it to install it. Its name is saved in /extensions.txt and its icon, start menu row and Apps entry appear.",
              "To remove it, select its row and choose Remove or press Delete. Removing asks first, closes its window and removes its icons, but keeps its files on disk."
            ],
            "anchor": "task-5"
          },
          {
            "title": "Check for and apply an update",
            "steps": [
              "Connect the network card (Intel PRO/1000 MT Desktop in VirtualBox, or e1000 in QEMU). Open Terminal and run update check. It prints your version and the latest version on the public site.",
              "Run update download. It fetches the ISO and compares its SHA-256 with stable-os.json. A bad or missing hash is refused with a plain message.",
              "Run update apply. It may run now or after a restart: if the in-memory verified marker is gone, update apply reads the manifest again, finds the downloaded image, and checks its size and SHA-256 before writing. It then hashes the image again, writes a backup, writes and verifies the new kernel, stages the boot loader for later updates, swaps the kernel and hash in and leaves user files untouched.",
              "Reboot to finish. If the apply was cut short or the new kernel fails its check, the loader starts the old kernel and shows a plain fallback line at the top of the desktop."
            ],
            "anchor": "task-6"
          },
          {
            "title": "Inspect an app and end it with Task Manager",
            "steps": [
              "Press Ctrl+Shift+Esc, or open Task Manager from its desktop icon, Start menu, Launcher or task bar button.",
              "On Processes, click a column header to sort, click the search box or press / or Ctrl+F and type to filter, and click a row to see its details.",
              "Click End task or press Delete on the selected app, then confirm with Enter or End task. Every window of that app closes; Esc or Cancel keeps them.",
              "Open Performance to watch the CPU, heap memory, disk and network curves from real kernel counters, and About for the version, processor, memory totals, uptime and the read list."
            ],
            "anchor": "task-7"
          },
          {
            "title": "Use the shared clipboard and history",
            "steps": [
              "Select text in Editor, Notes, Journal or Read, or type in Terminal, Search, Browser, Settings or Task Manager, and press Ctrl+C to copy or Ctrl+X to cut. The clipboard is shared by every app.",
              "Press Ctrl+V in any text field to paste the current entry. Paste into a non-text window or Launcher does nothing.",
              "Press Win+V or click the clipboard button in the task bar to open the history panel. Up and Down move, Enter picks an entry and pastes it into the focused text field, Delete removes an entry and Esc closes the panel.",
              "History keeps the 8 most recent entries, newest first, moves duplicates to the top and cuts each entry to 4096 bytes. It lives in RAM only: reboot clears it and it is never written to disk."
            ],
            "anchor": "task-8"
          },
          {
            "title": "Restart, shut down and restore windows",
            "steps": [
              "Open a few windows and arrange them: snap one with Win+Left or Win+Right, maximise another with Win+Up, and leave the window you want focused in front.",
              "Press F10, use Down to reach Restart and press Enter. Pending Editor, Notes and Journal saves are flushed first and a short Saving... state shows only if it is quick. The session is written to /session.txt and the machine reboots.",
              "After the reboot the same windows reopen in the same places and states, clamped to the current screen above the task bar, and the saved window has focus. The Launcher is not restored and the session file is removed after it is read.",
              "To get a clean next boot, press F10, choose Shut down and press Enter. Saves are flushed, /session.txt is removed and the machine powers off. The next boot shows only Files and About.",
              "A missing, empty or corrupt /session.txt also gives the clean boot. At most 8 windows are saved; unknown apps and not-installed extensions are skipped."
            ],
            "anchor": "task-9"
          },
          {
            "title": "Open the command palette",
            "steps": [
              "Press Win+K to open the command palette centered over the desktop. Type to filter commands by name; Up and Down move, Enter runs the selected command and closes the palette, and Esc closes it with nothing done.",
              "With empty text the list shows recent apps first and then the first few apps. Type part of an app or extension name to filter; uninstalled extensions do not appear.",
              "Window actions (Maximize, Snap left, Snap right, Minimize, Close) act on the focused window and show No focused window when no window has focus. System actions include Settings, Task Manager, Restart and Shut down. Click a row to run it."
            ],
            "anchor": "task-10"
          },
          {
            "title": "Use multiple desktops",
            "steps": [
              "Click + in the task bar pager, or press Win+Shift+Up, to add an empty desktop. Up to 4 desktops can be open at once.",
              "Open apps on the new desktop. Each desktop keeps its own windows, positions, sizes, snapped or maximised state, task bar buttons and Alt+Tab list.",
              "Click a numbered pager button, or press Win+Shift+Left or Win+Shift+Right, to switch desktop. The current desktop has the purple selection fill and bar.",
              "Switch away from an empty extra desktop and it is removed automatically; desktop 1 is never removed. Adding a desktop while on an empty extra desktop removes that empty desktop first.",
              "Use Win+K and run New desktop or Next desktop from the command palette. New desktop is disabled with 4 desktops open at the cap; Next desktop is disabled with Only one desktop when there is one desktop.",
              "Restart saves the desktops and their windows in /session.txt (nvll-session 2). On the next boot the desktops and windows return; older nvll-session 1 files load as a single desktop, and a corrupt file gives a clean boot."
            ],
            "anchor": "task-11"
          },
          {
            "title": "Lock and unlock the screen",
            "steps": [
              "Press Win+L, or choose Lock in the Start menu or the command palette (Win+K, type lock, Enter).",
              "Type the password and press Enter. With no password set, press Enter alone. A wrong password shows Wrong password and clears the box.",
              "Set, change or remove the password in Settings, Lock screen. Only a salted SHA-256 hash is saved in /lock.txt."
            ],
            "anchor": "task-12"
          },
          {
            "title": "Delete files to Trash and restore them",
            "steps": [
              "Open Files and select a file or folder, or mark several with Space. Press Delete or click Delete. The confirm asks Move N item(s) to Trash?; Enter confirms and the items are moved to Trash.",
              "The Trash folder is hidden in normal root browsing. Click the Trash button in the Files toolbar to open the Trash view; each row shows the name, size and original path (from /...).",
              "Select an item and press Enter or R, or click Restore. The item goes back to its original full path, including nested folders, and folders come back with their contents. If a name exists there now, a plain restore failed error shows and the item stays in Trash.",
              "To remove one item for good press Del or click Delete inside Trash; the confirm asks Delete permanently? To clear everything click Empty Trash and confirm once. When nothing is left the view shows Trash is empty."
            ],
            "anchor": "task-13"
          },
          {
            "title": "Use tabs in Editor and Notes",
            "steps": [
              "In Files select a text file and press Enter: it opens in a tab of the Editor window. Open a second file the same way; it becomes a second tab in the same window, and opening a file already open in a tab switches to that tab.",
              "Click a tab or its small x, or use Ctrl+Tab and Shift+Ctrl+Tab to move between tabs, Ctrl+T for a new tab, Ctrl+W to close the current tab and Ctrl+S to save the current tab. A * on a tab means that tab has unsaved changes.",
              "Close a tab with unsaved changes and choose Enter or S to save, D to discard or Esc to cancel. Closing the last tab closes the window.",
              "In Notes open notes from the list into tabs and edit or switch between them with the same tab keys and unsaved confirm. A window holds at most 8 tabs and all Editor and Notes tabs share a 24 MiB text memory cap."
            ],
            "anchor": "task-14"
          },
          {
            "title": "Turn sound blips on or off",
            "steps": [
              "Open Settings from the task bar Settings button, the Settings desktop icon, the start menu or the tray clock.",
              "Press Down to reach Sound, or click Sound in the left list.",
              "Choose On or Off beside Sound blips, or press Enter or Space with Sound selected.",
              "Read the footer sound blips saved: on or sound blips saved: off, and check /settings.txt in Terminal for sound=1 or sound=0."
            ],
            "anchor": "task-15"
          },
          {
            "title": "Read boot, window open and memory speed numbers",
            "steps": [
              "Open Settings, About: Last boot: N ms, Used memory: N KiB of N KiB and Free memory: N KiB come from the PIT clock and the real heap allocator; an unmeasured value says not available.",
              "Open Task Manager and press Ctrl+Tab to Performance: the small Speed block above the four curves shows last boot ms, the slowest recent window open ms with the app name, and used, free and total memory in KiB. F5 Refresh rewrites /speed.txt and shows refreshed.",
              "Open a few apps, then return to Task Manager and press F5: the slowest open value updates to the slowest of the last 8 window opens.",
              "Open /speed.txt in Files (type speed to select it and press V for Read) to see plain lines boot_ms=, mem_total_kib=, mem_used_kib=, mem_free_kib=, slowest_open_ms= and slowest_app=; Files can also open it in Editor."
            ],
            "anchor": "task-16"
          },
          {
            "title": "Close a whole Editor or Notes window with unsaved tabs",
            "steps": [
              "Open two files in Editor tabs, or two notes in Notes tabs, and make a change in both so each tab shows *.",
              "Click the window X or press Alt+F4. The whole-window close stops and asks Save changes to <name> before closing? for the active dirty tab first, then the remaining dirty tabs in tab order. While the prompt is open another window-close request is ignored.",
              "Press Esc to cancel: the close stops, the window stays open and the remaining tabs keep their text and * marks.",
              "Close the window again and press Enter or S to save a tab, or D to discard it. Save writes that file and moves to the next dirty tab; Discard leaves the file on disk and moves on. After the last Save or Discard the window closes and the saved file is on disk while a discarded file is unchanged.",
              "Start a clean Editor or Notes window with no * tabs and close it: it closes at once with no prompt. The tab close button and Ctrl+W keep their single-tab Save, Discard and Cancel prompt."
            ],
            "anchor": "task-17"
          },
          {
            "title": "Find words in Editor or Notes",
            "steps": [
              "Open a text file in Editor or a note in Notes and press Ctrl+F. One Find bar opens at the bottom with one text box, a result line and Next and Close buttons.",
              "Type search words. The active tab is searched as you type, case-insensitive for plain letters, and the result line shows 1 of 4, 2 of 4 and so on, No matches, or Type to find when the box is empty. The current match is selected in purple and scrolled into view.",
              "Press Enter, F3 or Next to move to the next match; it wraps from the last match to 1 of 4. Press Shift+Enter or Shift+F3 to go to the previous match; it wraps from the first match to the last.",
              "Press Esc or click Close: the bar closes and focus returns to the text at the current match, with the selection kept. Press Ctrl+F again to focus the bar with the last search words kept; Ctrl+F while the bar already has focus does not open a second bar.",
              "Switch tabs: each tab remembers its own search words and current match, and the bar only acts on the active tab. Find does not mark the file dirty or change undo history or saved bytes; F2, Ctrl+S and Ctrl+Shift+S Save As still work."
            ],
            "anchor": "task-18"
          },
          {
            "title": "Preview Markdown in Editor or Notes",
            "steps": [
              "Open a file whose name ends in .md or .markdown in Editor, or a note whose name ends in .md, or save a file with that name with Save As or Ctrl+N. A plain Preview button appears at the right of the Editor tab bar or the Notes header, and Preview Markdown appears in the command palette.",
              "Press Ctrl+Shift+P or click Preview. The text becomes a read-only Markdown preview drawn with the existing widgets: H1 and H2 headings are larger (double size), H3 to H6 stay normal size, bullets, numbered lists and task boxes show plain text markers, code blocks and quotes are muted with a left bar, horizontal rules draw a thin line, links show label plus URL, and images show alt text plus path.",
              "Type some text, then press Ctrl+Shift+P or click Preview before saving: the preview shows the current text including unsaved edits, with * on the tab and Preview * in the footer. Preview does not change the text, cursor, selection, dirty flag or undo history.",
              "Scroll the preview with the wheel, Page Up, Page Down, Home or End. Press Ctrl+Shift+P again or click Edit to return to editing with the cursor and selection unchanged. Each tab remembers its own preview on or off; new tabs start in edit mode. Find bar, save, tabs and undo keep working.",
              "Inline bold, italic and code markers are dropped because the text layer has no per-word styles; H3 to H6 have no larger size beyond H1 and H2. There is no HTML rendering and no image drawing; links are shown as label plus URL and images as alt text plus path."
            ],
            "anchor": "task-19"
          },
          {
            "title": "Split Files panes, copy or move between them and use the disk map",
            "steps": [
              "Open Files and press F9. A second pane appears beside the first, each with its own path header and tabs. The active pane has the purple underline and gets the arrow keys and typing; Tab and Shift+Tab switch panes.",
              "Navigate one pane to the source folder and the other pane to the target folder. Select a file, folder or use Space to mark several entries, then press F6 to copy them into the other pane folder or Shift+F6 to move them. An existing target name gets ' (2)' before the extension, for example report (2).txt.",
              "Try to move a folder into itself or one of its own children: Files refuses with the plain notice move failed: folder into itself and changes nothing.",
              "Press the Map header button or open the command palette with Win+K and run Files map. Arrows move the purple outline over sibling rectangles, Enter opens the selected folder or file in Files, and Escape closes the map. In a window too small for the map, a plain list of the top 12 folders by size is shown instead.",
              "Press F9 again to return to one pane. The first pane keeps its folder and tabs."
            ],
            "anchor": "task-20"
          },
          {
            "title": "Make a local site with Sites and preview it in Browser",
            "steps": [
              "Open Sites from Launcher, the Start menu, the command palette or the Sites desktop icon. The left list shows each site with its title, updated date, index.html and folder slug; the right pane shows the title field and the plain text HTML editor.",
              "Choose New or press Tab to New and Enter. Type a title and press Enter. Sites makes a folder /sites/<slug>/ with a starter index.html (title as H1 and the paragraph Start writing here.) and meta.txt with title, created and updated, in nvll colours with no purple in the page.",
              "Edit the HTML in the text area. F6 or Save writes /sites/<slug>/index.html and shows a notice; while unsaved changes exist the title shows * and the window close, Restart and Shut down ask Save, Discard or Cancel.",
              "Press F5 or Preview to open the saved page in a Browser window (kind 10). Save first: Preview refuses with save first to preview the saved page while the editor is dirty.",
              "Rename changes the title in meta.txt only and keeps the folder. New with the same title makes the slug unique with -2, -3 and so on (for example renamed-site-2). Delete asks Delete site <title>? Enter to delete, Esc to cancel before removing the folder and its file.",
              "Sites keeps at most 16 sites and 64 KiB per file. At the limit it shows site limit reached: max 16 sites; a file over 64 KiB is refused with a plain message; a bad name or a full disk is also refused plainly."
            ],
            "anchor": "task-21"
          },
          {
            "title": "Open Home, read the cards and turn on Open Home at boot",
            "steps": [
              "Press Win+H, or open Home from the Start menu, Launcher Apps or the command palette (Home). The window shows a big 24-hour clock, the date, nvll 0.3.70 and up since HH:MM.",
              "Quick apps has Files, Editor, Terminal, Notes, Sites and Browser. Use Left and Right to pick one and Enter to open it. Tab and Shift+Tab move between cards, Left and Right move inside a card, Enter acts and F5 reloads. The clock updates on the minute.",
              "Open Editor from Quick apps, press Ctrl+T, type a line, save with Ctrl+Shift+S as /home-proof.txt and save again with Ctrl+S. Win+H returns to Home: Recent files shows home-proof.txt with its folder. Tab to the card and press Enter to reopen it in Editor. Folders and Trash entries are skipped and the card hides when nothing is recent.",
              "Install Tasks, add tasks and mark one done, then return to Home. Today shows Open tasks, Done today and the newest journal line with its date; each line hides when empty. Disk shows used and free KiB and Sites 3/16 when Sites has sites. Speed shows boot ms and open windows.",
              "Open Settings, Display and turn Open Home at boot On (or press H in Display). /settings.txt saves homeboot=1 and the next fresh boot opens Home instead of the Launcher. Turn it Off to save homeboot=0; the next boot opens the Launcher again."
            ],
            "anchor": "task-22"
          },
          {
            "title": "Read a PDF, EPUB or text file",
            "steps": [
              "Open Files, go to the folder, select read.txt and press V to view plain text in Read, or select a .epub or .pdf file and press Enter. Read's own library also opens .epub and .pdf files.",
              "In PDF mode, [ and ] step pages, Tab switches the page list and text, arrows and Page Up/Down scroll, Home/End go to top and bottom, Enter opens the selected page, and Esc hides the list then closes the PDF. Ctrl+A and Ctrl+C copy the current page text.",
              "Plain text must be up to 64 KiB. PDF pages are plain text only: there is no image drawing, no merged export, scanned pages are refused, encrypted and form PDFs are refused, vertical and CJK fonts are refused, and base-14 widths without /Widths are approximate."
            ],
            "anchor": "task-23"
          },
          {
            "title": "Play a video file",
            "steps": [
              "Open Files, select a .avi file and press Enter, or open Video from the desktop, start menu or Launcher and pick a file in its library.",
              "Space plays or pauses, S stops, Left and Right seek one second, comma and dot step one frame back or forward, Home and End jump to the first or last frame, and Tab switches the library and stage.",
              "Video plays uncompressed 24-bit RGB AVI only, with no audio, no compressed codecs and no other containers. The confirmed frame budget is 15 fps (66 ms per frame). Files are capped at 320x240, 8 MiB, 1200 frames and 1..15 fps."
            ],
            "anchor": "task-24"
          }
        ]
      },
      "groups": [
        {
          "name": "Get nvll OS and install",
          "items": [
            {
              "name": "What nvll OS is",
              "what": "A small x86-64 operating system that boots a machine itself. It has its own UEFI loader, kernel, desktop, nvlfs file system, shell, memory allocator, network stack and updater. Almost all of it is written in .nvl, the system's own language. The source is closed. It boots on UEFI only, not on legacy BIOS.",
              "how": "Read this page, then download the ISO from the nvll OS section of the site or from the download block above."
            },
            {
              "name": "Download the ISO",
              "what": "nvll-os-0.3.78.iso is a bootable UEFI image, 10,067,968 bytes (9.6 MB), with SHA-256 6da0f60b27c9b95a2fbe3e65a0834c0876961954553a9265846eabe95d77cb2e. It is not a Windows installer. Do not double-click it in Windows.",
              "how": "Use the Download ISO link at the top of this page, or https://sushiboii2.github.io/Nvll/os/nvll-os-0.3.78.iso."
            },
            {
              "name": "Stable update manifest",
              "what": "os/stable-os.json on the public site is the manifest the updater reads. It holds the latest version, ISO URL, file size, SHA-256 and a short notes token.",
              "how": "Open https://sushiboii2.github.io/Nvll/os/stable-os.json or run update check in Terminal."
            },
            {
              "name": "Virtual machine settings",
              "what": "Use a 64-bit x86 virtual machine with UEFI firmware (EFI), 256 MB RAM or more, and a 64 MB or larger disk on the IDE primary master for installs. Put the ISO in the optical drive. QEMU with OVMF is the tested path. The VirtualBox steps are written down and the owner booted 0.1.0 on VirtualBox 7.2.18 with EFI on and 256 MB, but the current builds are not tested here on VirtualBox.",
              "how": "Create a new VM, enable EFI, add 256 MB RAM, attach the ISO to the optical drive and start it."
            },
            {
              "name": "VirtualBox network adapter",
              "what": "In VirtualBox, set Adapter 1 to NAT and Adapter Type to Intel PRO/1000 MT Desktop. That is the e1000 card the tested driver takes. The default PCnet-FAST III is detected, but its receive path stalls after one frame.",
              "how": "Settings, Network, Adapter 1: tick Enable Network Adapter, attach to NAT, choose Intel PRO/1000 MT Desktop."
            },
            {
              "name": "QEMU settings",
              "what": "The tested command uses QEMU with OVMF firmware, 256 MB RAM and q35 or pc. Add an e1000 card with user-mode networking for updates, and a 64 MiB IDE disk for an install. With no disk, nvll OS uses an 8 MiB memory disk and warns that files are lost on reboot.",
              "how": "Boot with -machine q35 -m 256 and the OVMF CODE and VARS drives, plus -cdrom nvll-os-0.3.78.iso. For network use -netdev user,id=n0 -device e1000,netdev=n0,romfile=."
            },
            {
              "name": "Install to a disk",
              "what": "The install command writes a GPT, a FAT16 EFI system partition of 8 MiB and nvlfs in the rest of the disk. It rewrites every sector of the disk it names, so the disk must be blank or safe to erase. A disk smaller than about 6 MiB is refused. Files survive updates, but install does not keep an old file system.",
              "how": "Open Terminal, type install, read the disk name and size, then type install yes. Shut down, detach the ISO, and boot the disk again."
            },
            {
              "name": "First boot and display",
              "what": "The loader asks UEFI for a 1024x768 mode when the firmware lists one, and QEMU OVMF lists it as mode 7. If no such mode is listed, the firmware mode stays, for example 1280x800. The desktop scales to 100%, 125% or 150%. At 125% a 1024x768 screen is an 820x615 logical screen with an 820x579 desktop above the task bar; at 150% it is a 682x512 logical screen with a 682x476 desktop.",
              "how": "Start the VM. A fresh boot opens the Launcher as the only window; close it or click the desktop behind it. Check the resolution in the boot banner and the scale in Settings, Display."
            }
          ]
        },
        {
          "name": "Desktop and windows",
          "items": [
            {
              "name": "Desktop",
              "what": "A monochrome desktop with a wallpaper behind the icons and windows (near-black dots by default), fixed icons for the default apps and installed extensions, a task bar along the bottom, the nvll start button, window buttons, a network dot, a Settings button and a local clock. Right-click empty desktop opens New folder, New window, Settings, Display 150%/100%, Wallpaper and About.",
              "how": "Click an icon to select it and double-click or press Enter to open it. Right-click an icon for Open and New window. Right-click empty desktop for the desktop menu."
            },
            {
              "name": "Task bar",
              "what": "Shows the nvll mark, one button for each open window, and a tray with local time and date, network dot and Settings button. Each button names its window; same-app windows are numbered (Files 1, Files 2, Editor 1: ...) and use compact labels such as Fi2 or Te1 when the button is narrow. Click a window button to focus and raise its window. Click the focused window's button again to minimise it. Click a minimised window's button to restore it. The clock opens Settings on Time.",
              "how": "Use the task bar buttons with the mouse, or press F6 to focus the task bar and Left/Right plus Enter or Space."
            },
            {
              "name": "Start menu",
              "what": "Opens from the nvll button. It lists installed apps including nvll Wallpaper, a New window row for the focused app, a Display 150%/100% row, a Lock row, and Restart and Shut down rows at the bottom. When all six extensions are installed, the menu fits at 100%, 125% and 150%.",
              "how": "Click the nvll button, or press F10. Use Up/Down and Enter or Space. Esc closes it. Lock locks the screen at once. Restart saves the window session and reboots; Shut down flushes text saves, clears the session and powers off."
            },
            {
              "name": "Command palette",
              "what": "Win+K opens a centered monochrome command palette with one text field and a list. Typing filters case-insensitively by substring on command names, best match first, and the selected row stays in view. Commands cover every OS app and installed extension (including the Wallpaper command), window actions on the focused window (Maximize, Snap left, Snap right, Minimize, Close), and system actions (Settings, Task Manager, Lock, Restart, Shut down, New desktop, Next desktop). New desktop is disabled with 4 desktops open at the cap and Next desktop is disabled with Only one desktop when there is one desktop. Uninstalled extensions are hidden; window actions show No focused window when no window has focus. Empty text shows recent apps then the first few apps.",
              "how": "Press Win+K, type to filter, use Up/Down, Enter to run and Esc to close. Click a row to run it. Purple marks focus, cursor and selection."
            },
            {
              "name": "Power menu and session restore",
              "what": "Restart and Shut down are the last two rows of the Start menu. Restart flushes pending Editor, Notes and Journal saves, writes the open desktops and window layout to /session.txt (nvll-session 2: desktop lines and at most 8 windows with desktop, kind, app, position, size, snapped or maximised state and focus), then reboots. On the next boot the desktops and those windows reopen in the same places, clamped to the current screen above the task bar, with the saved focus; the Launcher and unknown or not-installed apps are skipped. Shut down flushes saves, removes /session.txt and powers off, so the next boot opens the Launcher as the only window. A missing or corrupt /session.txt gives a clean boot.",
              "how": "Press F10, move to Restart or Shut down with Up/Down and press Enter, or click the row. Esc closes the menu."
            },
            {
              "name": "Move a window",
              "what": "Drag a window by its title bar. Windows stay clamped inside the desktop and can be restored to their saved position when you return from 125% or 150% to 100%. Drag to the left or right edge to snap to a half, to a corner for a quarter, or to the top edge to maximise; drag away to restore the previous size.",
              "how": "Press and drag the title bar with the left mouse button. A grey and purple outline previews the snap target while near an edge."
            },
            {
              "name": "Snap a window",
              "what": "Drag a window to the left or right edge to snap it to half the screen, to a corner for a quarter, or to the top edge to maximise. Dragging it away from the edge restores its previous size. A grey and purple outline previews the target while near an edge. Win+Left/Right snap halves, Win+Up maximises or moves a half to its top quarter, Win+Down restores a maximised or snapped window and otherwise minimises, and corners use Win+Left/Right then Win+Up/Down. Snapping works for every window kind, keeps 12 slots, Alt+Tab, task bar layout, 100%, 125% and 150% scaling, and snapped sizes never overlap the task bar.",
              "how": "Drag the title bar to an edge or corner, or press Win+Left, Win+Right, Win+Up or Win+Down. For a corner press Win+Left/Right then Win+Up/Down. Drag a snapped window away or press Win+Down to restore it."
            },
            {
              "name": "Resize a window",
              "what": "Drag any edge or corner to resize. The smallest window is 200x140, and the window is clamped to the desktop.",
              "how": "Press and drag an edge or corner with the left mouse button."
            },
            {
              "name": "Focus and raise a window",
              "what": "Keyboard input goes only to the focused window. The focused window has a purple title bar, an accent border and a filled square before its title. Click a window to focus and raise it. There are 12 window slots; Files, Editor, Notes, Terminal, Browser and the extensions allow several windows at once, each with its own state, while About, Settings, Compress, Read, Player, Video and Launcher stay single-window. When all 12 slots are full, a new window shows the plain line no room for another window and the system keeps running.",
              "how": "Click the window or its task bar button. Press Alt+Tab to cycle through visible windows."
            },
            {
              "name": "Several windows of one app",
              "what": "Files, Editor, Notes, Terminal, Browser and the extensions Tasks, Journal, Today, Search, Board and Tables can each have several windows at once. Each window keeps its own state: folder and marks in Files, text, cursor, unsaved mark and undo in Editor, open note in Notes, cwd, history and scrollback in Terminal, page, scroll and history in Browser, and each extension its own view. Closing one window does not disturb the others, and saving one Editor never overwrites another unsaved text.",
              "how": "Use New window in the start menu or desktop right-click menu, right-click an icon and choose New window, Shift+click or double-click its desktop icon, or open the app again from Launcher. The task bar gives each window a numbered button."
            },
            {
              "name": "Minimise, maximise and close",
              "what": "Minimise hides a window and leaves its task bar button. Maximise fills the desktop above the task bar and keeps the old rectangle; the title button becomes restore. Close removes the window and focuses the next window. Every window also has resize edges and corners. Win+Up maximises, Win+Down restores or minimises, and Win+Left/Right snap halves. Closing an Editor or Notes window with unsaved tabs stops and asks about every dirty tab first, and Cancel keeps the window open.",
              "how": "Use the title bar buttons, or press Alt+F4 to close the focused window. Press F6 then Space on a task bar button to minimise or restore. Use Win+Left/Right/Up/Down for snaps."
            },
            {
              "name": "Alt+Tab and Alt+F4",
              "what": "Alt+Tab cycles the visible windows and raises the next one. Alt+F4 closes the focused window. Alt+F4 on an Editor or Notes window with unsaved tabs stops and asks about every dirty tab first.",
              "how": "Press Alt+Tab or Alt+F4 from the desktop or any focused window."
            },
            {
              "name": "Keyboard basics",
              "what": "The keyboard is PS/2 scan code set 1 with a US English layout only. Typing goes to the focused window. Files, Editor, Terminal, Notes and other text apps take printable keys, Backspace, Delete, Enter, Tab and arrows. F6 focuses the task bar, F10 opens the start menu, Esc closes menus and dialogs, and Win+Left/Right/Up/Down snap, maximise, restore or minimise the focused window. There is no keyboard layout switch.",
              "how": "Use Tab and arrows in fields, Enter to confirm, Esc to cancel. Use the shortcuts printed in each app footer."
            },
            {
              "name": "Mouse basics",
              "what": "The PS/2 mouse pointer is clamped to the screen and works at 100%, 125% and 150%. Left-click selects or opens. Right-click opens the desktop menu on empty desktop, or Open and New window on an icon. The wheel scrolls lists and text in Files, Editor, Read, Compress, Browser, Search, Tables and other scrolled views when the pointer is over the focused window.",
              "how": "Move, click, double-click, right-click and scroll with a PS/2 or virtual mouse. A middle click on a Browser link opens it in a new tab; elsewhere it does nothing."
            },
            {
              "name": "Multiple desktops",
              "what": "nvll OS has up to 4 virtual desktops at a time, each holding its own windows. The task bar pager shows numbered buttons and + while there is room for another desktop; the current desktop uses the purple selection fill and bar. New desktops start empty. Switching away from an empty extra desktop removes it, adding a desktop while on an empty extra desktop removes that empty desktop first, and desktop 1 is never removed. The Launcher, Start menu and command palette appear on every desktop and open on the current desktop. Alt+Tab, the task switcher overlay and task bar window buttons show only the current desktop. Snapping, clipboard, 12 window slots in total across all desktops and 100%/125%/150% scaling keep working.",
              "how": "Click a numbered pager button or +, or press Win+Shift+Left (previous), Win+Shift+Right (next) and Win+Shift+Up (new desktop). Win+K then New desktop or Next desktop also works. Existing Win+Left/Right/Up/Down snapping, Win+V clipboard and Win+K palette are unchanged."
            },
            {
              "name": "Notices (toasts)",
              "what": "Small monochrome toast panels in the bottom-right corner above the task bar. Up to 3 stack, newest at the bottom, each hides after about 4 seconds and a click dismisses it at once. Each toast has an app icon, a short title and one plain line of text, with purple only as a thin accent bar. Toasts show on the current desktop and do not move focus away from the window you are typing in. They fire for real events only: Update found: 0.3.xx, update download done or failed, update apply done or failed, Saved: <name> for Editor, Notes and Journal, Settings saved, Launcher extension install or remove, and Closed <app> when Task Manager ends a task.",
              "how": "Use the apps and updates as usual; notices appear by themselves. Turn them off in Settings, Display, Show notices."
            },
            {
              "name": "Lock screen",
              "what": "A full-screen lock screen with a near-black background and subtle dot pattern, a large local clock (same time zone and daylight saving as the task bar), the date and current UTC offset, the user name nvll, and a password box that says Press Enter to unlock. Typed password characters show only as asterisks. Purple is used only for the focus bar and cursor. Lock with Win+L, the Start menu Lock row or the command palette Lock command. While locked, windows, the task bar, menus, the command palette, desktop clicks and notices are hidden and inactive; only the lock screen takes input. A wrong password is refused in plain text with Wrong password and clears the box. With no password set, the lock screen says No password set: Win+L only hides the screen, and Enter unlocks. Unlocking returns the same windows and desktops as before. A restart or reboot with a password set keeps the password and starts on the lock screen; session restore continues after unlock.",
              "how": "Press Win+L, or choose Lock in the Start menu (F10 then the Lock row) or the command palette (Win+K, type lock, Enter). Type the password and press Enter. With no password set, Win+L only hides the screen and Enter unlocks. Set, change or remove the password in Settings, Lock screen."
            }
          ]
        },
        {
          "name": "Settings",
          "items": [
            {
              "name": "Open Settings",
              "what": "One window with seven sections on the left: Display, Time, Network, Storage, About, Lock screen and Sound. The task bar Settings button, the start menu row, the Settings desktop icon, the desktop right-click menu and the tray clock all open it.",
              "how": "Click Settings or press Enter on Settings in the start menu. Up/Down moves between sections, Left/Right changes a value and Enter activates a button."
            },
            {
              "name": "Display scale",
              "what": "100%, 125% or 150%. 125% uses fixed-point 5/4 math and the existing 8x16 bitmap font as sharp whole-pixel cells (10x20 physical pixels per glyph), so text, 1 px borders, icons and hit boxes stay sharp without blurry fractional fonts. The whole desktop scales, including windows, text, desktop icons, start menu and task bar, and the pointer and all hit tests use the same scaled coordinates. At 125% a 1024x768 screen is an 820x615 logical screen with an 820x579 desktop above the task bar. Going back to 100% restores each window to its saved rectangle and clamps it to the screen; switching between 125% and 150% keeps the saved 100% rectangles. The scale is saved in /settings.txt as scale=100, scale=125 or scale=150. Old scale=100 and scale=150 files load; missing scale defaults to 100 and invalid values fall back to 100.",
              "how": "Settings, Display, click 100%, 125% or 150%; Left/Right and Enter also cycle 100, 125 and 150. The shell command scale [100|125|150] also works."
            },
            {
              "name": "Wallpaper",
              "what": "Settings, Display has a Wallpaper button that opens nvll Wallpaper (window kind 19), also in the Start menu, the desktop right-click menu and the command palette. Built-in wallpapers are Default (near-black dots), Solid near-black, Grid, Diagonals, Rings and Stars, all drawn in code in the monochrome grey palette. The maker has a 320x240 canvas for the mouse pen and eraser, three pen sizes, six grey steps from near-black to mid grey only, no colours or purple, generator buttons for dots, grid, stripes and rings, Undo (6 steps, Ctrl+Z), Clear with a confirm and an Apply button. Apply saves a custom drawing as a 320x240 BMP in /wallpaper/wallpaper.bmp and the chosen mode as wallpaper= in /settings.txt (default, solid, grid, diagonals, rings, stars or custom); the default is omitted from the file. A missing, empty, oversized or invalid wallpaper file falls back to Default with a plain line; for example a deleted /wallpaper/wallpaper.bmp shows wallpaper file missing: using Default. Save errors are plain: disk write failed, file is too large, or could not save settings: disk write failed. The desktop cache is built once per wallpaper change, so the desktop redraws at 100%, 125% and 150% without flicker when windows move.",
              "how": "Open Settings, Display and click Wallpaper, press F10 and pick Wallpaper in the Start menu, right-click empty desktop and pick Wallpaper, or press Win+K and run Wallpaper. Pick a built-in tile, or draw on the left canvas and click Apply. The footer shows the saved path or the plain error line."
            },
            {
              "name": "Show notices",
              "what": "Turns desktop notices (toasts) on or off. The default is on. When on, real events show a toast in the bottom-right corner for about 4 seconds. When off, no toasts appear and existing ones are cleared. The choice is saved in /settings.txt as notices=0 when off; an old file without the key stays on.",
              "how": "Settings, Display, Show notices, click On or Off."
            },
            {
              "name": "Lock screen password, retry wait and recovery code",
              "what": "Settings, Lock screen has a plain password field: click Set password, type 4 to 31 characters (shown as asterisks), then type it again. Change password and Remove password need the current password. Only a random 16-byte salt and a salted SHA-256 hash are stored in /lock.txt (header nvll-lock 1, salt= 32 hex chars, hash= 64 hex chars); the plain password is never saved, shown or logged. Setting or changing the password shows a one-time recovery code of 12 lowercase hex characters in 4-4-4 groups; only its random 16-byte salt (rsalt= 32 hex chars) and salted SHA-256 hash (rhash= 64 hex chars) are stored in /lock.txt, never the plain code. A wrong password is refused with plain text. The first three wrong tries have no wait; then the wait grows: 30 seconds, 60 seconds, 120 seconds, and stays at 120 seconds. The remaining seconds count down on screen and input is blocked during the wait. The wait and wrong count are kept in RAM only: a right password, a recovery-code reset or a reboot clears them; waiting out a wait keeps the count. The lock screen has a Forgot password button: it takes the recovery code, refuses a wrong code plainly with \"Wrong recovery code\", and lets the user set a new password and get a new one-time code. With no password set, Win+L only hides the screen. An optional Lock after 5 minutes idle setting turns on idle lock and is saved as lock_idle=1 in /settings.txt only when on; the default is off. Older 0.3.76 /lock.txt files load with no recovery code until the password is changed or New recovery code is used.",
              "how": "Settings, Lock screen: click Set password, Change password or Remove password. For idle lock click On or Off beside Lock after 5 minutes idle. On the lock screen click Forgot password or press Tab then Enter. When an older /lock.txt has no recovery hash, click New recovery code after entering the current password."
            },
            {
              "name": "Time zone",
              "what": "Whole-hour presets plus India (+5:30), Nepal (+5:45), Adelaide (+9:30) and Chatham (+12:45). The task bar clock, Settings Time, Journal, Today and Compress use the saved zone. Whole hours are stored in tz= and extra minutes in tz_min= in /settings.txt.",
              "how": "Settings, Time, click a time zone row or use the arrow controls. The footer confirms the saved zone."
            },
            {
              "name": "Daylight saving",
              "what": "Named rules: off, Australia (Sydney), Europe (London) and US (New York). The rule adds one hour inside the summer dates for the current year. Settings Time shows the rule and the active UTC offset, for example active now: UTC+11 for Sydney.",
              "how": "Settings, Time, Daylight saving, choose DST with the arrow controls."
            },
            {
              "name": "NTP time sync",
              "what": "The system syncs once at start after the network is up, and Settings Time has a Sync time now button. The SNTP client asks pool.ntp.org on UDP port 123 with a 5-second timeout and checks the 48-byte reply. On success it sets the clock, shows time sync ok and saves UTC to the CMOS real-time clock. On failure it shows time sync failed and keeps the current time.",
              "how": "Settings, Time, Sync time now. Connect a network card first."
            },
            {
              "name": "Network DHCP",
              "what": "Shows the detected adapter, link state, IP address, gateway and DNS. DHCP is the default mode and saves net=dhcp in /settings.txt. Run DHCP asks the network for an address again.",
              "how": "Settings, Network, click Run DHCP."
            },
            {
              "name": "Network static IP",
              "what": "Choose Static to edit Address, Mask, Gateway and DNS. Bad values show plain errors: invalid IP address, invalid subnet mask, invalid gateway, invalid DNS server or gateway is not in the subnet. Save static writes net=static with ip=, mask=, gw= and dns= to /settings.txt. A fresh boot applies the saved static values; bad saved values fall back to DHCP.",
              "how": "Settings, Network, click Static, click a value to edit it, then click Save static."
            },
            {
              "name": "Storage",
              "what": "Shows the disk size and model, used and free space, and file count. On a memory disk it warns memory disk: settings are not kept. A real installed disk stores settings in /settings.txt.",
              "how": "Settings, Storage."
            },
            {
              "name": "About",
              "what": "Shows the nvll OS version, used and total heap, the .nvl share and code lines, and the line UEFI only - nvll desktop 0.3.66. The About window also opens from the desktop right-click menu, the start menu and the Launcher.",
              "how": "Settings, About."
            },
            {
              "name": "Sound blips",
              "what": "Settings, Sound has a Sound blips toggle, On or Off, with default On. With On, nvll OS plays short PC speaker tones through the PIT ports 0x43, 0x42 and 0x61: one 523 Hz, 70 ms boot tone when the desktop is ready, a soft 880 Hz, 40 ms click on buttons, menu items and Editor or Notes tab close boxes, a two-note 659 Hz then 880 Hz alert for a notice toast, and a lower 196 Hz, 110 ms error tone for a wrong password, refused action or error message. No tones play on scrolling, typing, the task bar clock, mouse move or window drag. The choice is saved in /settings.txt as sound=1 or sound=0; old settings default to On and invalid values are ignored. When Off no tones play at all, and a missing PC speaker makes no error.",
              "how": "Settings, Sound, click On or Off beside Sound blips, or press Left/Right then Enter or Space. Read /settings.txt in Terminal for sound=1 or sound=0."
            },
            {
              "name": "Saved settings",
              "what": "Settings saves atomically: it writes /settings.tmp, reads it back, then swaps it into /settings.txt and keeps /settings.old. A stale temp file is removed at boot and the old file is restored when needed. Missing or bad values fall back to defaults. The file can hold scale, tz, tz_min, dst, read_scale, notices, sound, lock_idle, homeboot, wallpaper, net, ip, mask, gw and dns. sound accepts 1 (On, default) or 0 (Off) and old files without it load as On. scale accepts 100, 125 or 150; old scale=100 and scale=150 files load, a missing scale defaults to 100 and an invalid value falls back to 100. wallpaper is default, solid, grid, diagonals, rings, stars or custom; default is omitted, old files load as Default, and missing or invalid values fall back to Default. A custom drawing is stored in /wallpaper/wallpaper.bmp; a missing or bad file falls back to Default with a plain line. homeboot accepts 1 (On) or 0 (Off), defaults to Off and is saved as homeboot=1 or homeboot=0 when Open Home at boot is toggled in Display (keyboard H). The lock screen password hash lives in /lock.txt, not in /settings.txt.",
              "how": "Changes save when you pick them in Settings. Read the file in Terminal with cat /settings.txt."
            }
          ]
        },
        {
          "name": "Default apps",
          "items": [
            {
              "name": "Files",
              "what": "Browses folders, opens folders with Enter or double-click and goes up with Backspace or the parent row. Shows names and sizes. Files windows keep up to 8 tabs: the tab bar shows the folder name on each tab with a purple underline on the active tab; Ctrl+T opens a new tab at the current folder, Ctrl+W closes the active tab (the last tab stays open and resets to root), Ctrl+Tab and Ctrl+Shift+Tab switch tabs, clicking a tab switches, and each tab keeps its own folder, selection, scroll position and search query. The window title shows the active tab's folder. The search box under the tab bar filters the active folder by name, case-insensitive substring, and shows a match count; Esc or Clear empties it and shows all entries, and typing there does not trigger type-ahead. F8, the small Preview header button or palette command 29 Files preview toggles a preview pane on the right: about a third of the window wide and full height, and full width below 480 px. A selected text file shows its name, size, full path and the first 4 KiB (4096 bytes) of wrapped text; other files show the exact words not text; a selected folder shows its name, path and entry count; nothing selected shows select a file. Space marks items, Shift+Up/Down and Shift+click mark ranges, Ctrl+click toggles one item, and Esc clears marks. N makes a folder, F2 renames, Delete moves the selected or marked items to the on-disk Trash after a confirm, F5 or R refreshes. Ctrl+C copies, Ctrl+X cuts, Ctrl+V pastes files and folders, with name clash, self-copy and space checks. Type-ahead selects the first matching name. The wheel and scroll bar scroll long lists. New disks hold 256 entries per folder. The Trash row is hidden in normal root browsing; use the Trash button to open the Trash view. Renaming or deleting in one tab updates the others, and a tab pointing at a folder that no longer exists falls back to root with the notice folder no longer exists - back at /. Split panes: F9 opens a second pane beside the first, each with its own folder, tabs, selection, scroll and small path header; the active pane has the purple underline and gets the keyboard, Tab and Shift+Tab switch panes, and F9 off keeps the first pane folder and tabs. F6 copies and Shift+F6 moves selected files, folders or multi-selection into the other pane folder; an existing name gets ' (2)' before the extension, and a folder moved into itself or its own child shows move failed: folder into itself. The Map header button or palette command 30 Files map opens a two-level disk map sized by file bytes: folders hold their children, labels draw only where they fit, empty folders show as small plain boxes, the footer shows used and free space, arrows move over siblings with a purple 2 px outline, Enter opens the folder or file in Files, Escape closes, and a small window shows the top 12 folders by size as a plain list.",
              "how": "Open Files from the desktop icon, start menu or Launcher. Enter on a text file opens Editor; Enter on a .png, .bmp or .wav opens Player. The Trash button in the Files toolbar opens the Trash view. F8 or the Preview button toggles the preview pane, Ctrl+F focuses the search box, and Ctrl+T, Ctrl+W, Ctrl+Tab and Ctrl+Shift+Tab manage tabs."
            },
            {
              "name": "Sites",
              "what": "Makes simple local websites in nvll style. Window kind 20; two panes: a site list with title, updated date, index.html and folder slug, and for the chosen site a title field, a wrapped plain text HTML editor, Save (F6) and Preview (F5). New makes /sites/<slug>/index.html and meta.txt (title, created, updated) from one starter template with the title as H1 and the paragraph Start writing here. in nvll colours with no purple. Slugs use lower case letters, digits and dashes from the title and are made unique with -2, -3 and so on. Rename changes the title in meta.txt only and keeps the folder; Delete confirms with Delete site <title>? Enter to delete, Esc to cancel and removes the folder and file. Save shows a notice and a dirty title shows *; closing, Restart or Shut down while dirty asks Save, Discard or Cancel like Editor. The app holds at most 16 sites and 64 KiB per file with plain refusal messages for the limit, a too-big file, a bad name or a full disk. Tab moves between the list, title field, text and buttons; Enter picks a site; Esc backs out of a confirm; every control has a purple focus ring at 100% and 150%.",
              "how": "Open Sites from Launcher Apps, the Start menu or the command palette (Sites). Choose New and type a title, edit the HTML and press F6 to save, then F5 to preview in Browser. Rename keeps the folder and Delete removes it after the confirm."
            },
            {
              "name": "Home",
              "what": "Built-in Home window (kind 21) fed by real OS data. A big 24-hour clock and the date sit above Quick apps (Files, Editor, Terminal, Notes, Sites, Browser), Recent files (last 5 touched by Editor, Notes or Files, newest first, name and folder; Enter opens in Editor; hidden when empty), Today (open tasks, done tasks and the newest journal line with date; empty lines hidden), Disk (used and free KiB plus Sites 3/16 when sites exist) and Speed (boot ms and open windows). Every card has a purple focus ring at 100%, 125% and 150%; empty cards collapse with no gap. Tab/Shift+Tab move between cards, Left/Right move inside a card, Enter acts, F5 reloads, the clock updates on the minute and Win+H opens Home. Settings Display has Open Home at boot, saved as homeboot=1 or 0 with default off; when on a fresh boot opens Home instead of Launcher.",
              "how": "Press Win+H or open Home from Launcher Apps, the Start menu or the command palette. Use Tab and the arrow keys, Enter to open a quick app or recent file, and F5 to reload. In Settings, Display turn Open Home at boot On or Off."
            },
            {
              "name": "Editor",
              "what": "Edits text files up to 64 KiB (65536 bytes). A larger file opens with a plain error line, and a short buffer shows a plain out-of-memory line. Keys: arrows, Home, End, Page Up/Down, Backspace, Delete, Enter and Tab. F2 or Ctrl+S saves, Ctrl+Shift+S opens Save As, Ctrl+Shift+P toggles a read-only Markdown preview for .md and .markdown files (also Preview Markdown in the command palette and a plain Preview/Edit button in the tab bar): headings, lists, task boxes, code blocks, quotes, rules, links as label plus URL, images as alt text plus path, current text including unsaved edits, scroll with wheel/Page Up/Down/Home/End, per-tab preview state, new tabs start in edit mode, F3 finds the next match in the Find bar, F4 or Ctrl+N opens a new buffer. Ctrl+F opens the Find bar at the bottom of the window: type words to search the active tab as you type, case-insensitive for plain letters; Enter, F3 or Next goes to the next match with wrap, Shift+Enter or Shift+F3 goes to the previous match, and the current match is selected and scrolled into view. Esc or Close closes the bar and returns to the text at the current match; Ctrl+F again focuses the bar with the last words kept. Empty search words show Type to find and no matches show No matches; Find is read-only and each tab keeps its own words and match index. Ctrl+Z undoes, Ctrl+Y or Ctrl+Shift+Z redoes. Shift+arrows, Shift+Home/End and Shift+PgUp/PgDn select, Ctrl+A selects all, Ctrl+C/X/V use the shared clipboard and its 8-entry RAM history; a paste that would pass 65536 bytes is blocked with a plain message. Click places the cursor, drag selects, double-click selects a word. The wheel and scroll bar scroll. The title shows * when unsaved. Long lines scroll horizontally. Editor windows keep up to 8 file tabs at the top: each tab shows the file name, a * when unsaved and a thin purple mark on the active tab, with its own path, text, cursor, selection, scroll, undo history and unsaved flag. Click a tab or its x, or use Ctrl+T, Ctrl+W, Ctrl+Tab, Shift+Ctrl+Tab and Ctrl+S; closing a dirty tab asks Save, Discard or Cancel. Closing the whole Editor window with its X button, Alt+F4, the command palette close, End task, or Restart or Shut down asks Save, Discard or Cancel for each dirty tab first, in the same fixed order; Cancel keeps the window open with the remaining tabs unchanged.",
              "how": "Open a text file from Files, or open Editor from the desktop, start menu or Launcher."
            },
            {
              "name": "Terminal",
              "what": "Runs the nvll shell commands in a window. It keeps 256 lines of scrollback; Shift+PageUp and Shift+PageDown move through history. Ctrl+C copies the input line, Ctrl+X copies and clears it, and Ctrl+V pastes the shared clipboard and skips CR/LF. Commands include ls, cd, pwd, cat, write, mkdir, rm, format, disks, df, net, dhcp, dns, ping, fetch, https, https12, time, about, scale, install, update check, update download, update apply, update debug and crypto. A raw text shell is the fallback when the display is too small for the desktop.",
              "how": "Open Terminal from the desktop icon, start menu or Launcher. Type help for the command list."
            },
            {
              "name": "Settings",
              "what": "The Settings app described in the Settings section: Display, Time, Network, Storage, About, Lock screen and Sound. It also opens from the tray clock, task bar button and desktop menu.",
              "how": "Open Settings from the desktop icon, start menu, task bar or Launcher."
            },
            {
              "name": "nvll Wallpaper",
              "what": "A single core window, like Settings, for choosing or making the desktop wallpaper. The top row picks Default, Solid, Grid, Diagonals, Rings or Stars; each is monochrome and draws behind desktop icons and windows. The maker canvas takes the mouse pen and eraser with S, M and L sizes and six grey swatches (near-black to mid grey, no colours). Generate fills the canvas with Dots, Grid, Stripes or Rings; Undo (or Ctrl+Z) steps back up to 6 changes; Clear asks first and Enter clears, Esc cancels. Apply shows the preview on the desktop, saves /wallpaper/wallpaper.bmp and writes wallpaper=custom to /settings.txt. Drags are tracked in canvas coordinates at 100%, 125% and 150%.",
              "how": "Open from Settings, Display, Wallpaper; the Start menu Wallpaper row; the desktop right-click Wallpaper row; or Win+K then Wallpaper. Draw with the left mouse button, pick tools and greys on the right, then click Apply."
            },
            {
              "name": "Notes",
              "what": "Stores plain notes as /notes/<name>.txt. The left pane lists notes; the right pane edits the selected note with its own 65536-byte (64 KiB) buffer, undo/redo, selection and shared clipboard. Click and drag selects text like Editor, and Ctrl+C/X/V work on that drag selection. F2 or Ctrl+S saves under /notes, Ctrl+Shift+P toggles the same read-only Markdown preview for note names ending in .md (also Preview Markdown in the command palette and a plain Preview/Edit button in the header), showing unsaved edits and keeping cursor and selection; each tab remembers its own preview state and new tabs start in edit mode, Ctrl+F opens the same Find bar as Editor (type to search the active note, Enter/F3 next, Shift+Enter/Shift+F3 previous, Esc/Close back to the text), Ctrl+N or N makes a new note, F5 refreshes, Delete asks before removing a note. Notes shows * for unsaved changes and plain messages for a note over 64 KiB, a full note, a paste that would pass the cap, or short memory. Notes windows keep up to 8 note tabs: open notes from the list into tabs, switch by clicking a tab or Ctrl+Tab/Shift+Ctrl+Tab, Ctrl+T for a new note tab, Ctrl+W to close a tab and Ctrl+S to save. A dirty tab shows * and closing asks Save, Discard or Cancel. Closing the whole Notes window with its X button, Alt+F4, the command palette close, End task, or Restart or Shut down asks Save, Discard or Cancel for each dirty tab first, in the same fixed order; Cancel keeps the window open with the remaining tabs unchanged.",
              "how": "Open Notes from the desktop icon, start menu or Launcher. Type a note name and Enter when asked."
            },
            {
              "name": "Editor and Notes tabs",
              "what": "Editor and Notes windows keep up to 8 open files in tabs at the top of the window. Each tab shows the file name, a * when it has unsaved changes, and the active tab has only a thin purple mark. Each tab keeps its own path, text buffer, cursor, selection, scroll, undo/redo history and unsaved flag. Click a tab to switch, click its small x or press Ctrl+W to close it; Ctrl+T opens a new tab (an untitled Editor buffer or a new note), Ctrl+Tab and Shift+Ctrl+Tab move between tabs, and Ctrl+S saves the current tab. Closing a tab with unsaved changes shows a plain confirm: Enter or S saves then closes, D discards and closes, Esc cancels and keeps the tab. Closing the last tab closes the window, still asking when unsaved. In Files, Enter opens a file in a new tab of the existing Editor window when there is room and switches to that tab when the file is already open; a full window or memory cap shows a plain notice. Each tab keeps the 64 KiB per-file text cap, all tabs in one window are capped at 8, and all Editor and Notes tabs share a 24 MiB text memory cap. Closing the whole Editor or Notes window with X, Alt+F4, the command palette close, End task, or Restart or Shut down asks about every dirty tab in a fixed order: the active dirty tab first, then the rest in tab order. Each prompt says Save changes to <name> before closing? with Enter/S = Save, D = Discard, Esc = Cancel. Save writes that tab and moves to the next dirty tab; Discard leaves it and moves on; Cancel stops the whole close and leaves the window open with all remaining tabs unchanged. After the last Save or Discard the window closes right away. While this prompt is open another window-close request is ignored. A clean window closes with no prompt.",
              "how": "Open files in Editor from Files with Enter, or notes in Notes from the list. Click a tab to switch; click its x or press Ctrl+W to close; press Ctrl+T for a new tab, Ctrl+Tab or Shift+Ctrl+Tab to cycle and Ctrl+S to save the current tab."
            },
            {
              "name": "Compress",
              "what": "Has a file browser and a ZIP archive viewer. Open a .zip from Files or with Enter in the browser to see its scrollable entry list (name and size, up to 256 entries). Enter extracts all entries into a folder named after the ZIP in the same folder, adding (2), (3) and so on on a clash. E extracts all entries to a chosen folder, X extracts the selected entry; C or F2 makes a ZIP. New in 0.3.72: Compress compresses entries with raw DEFLATE. A pure kernel module deflate.nvl implements LZ77 with a 32 KiB window and hash chains (32,768 head entries and a 32,768 previous-position ring, max chain 32), fixed Huffman codes for both literal/length and distance trees and one final fixed-Huffman block; canonical codes are emitted most-significant bit first into the low-bit-first stream. The compressor is bounded by def_max_in = 1,048,576 input bytes, def_max_probes = 500,000 chain probes and a caller output cap, with def_status 0 ok, 1 cap reached, 2 input too large and 3 probe budget reached. For files over 1 KiB and up to 1 MiB, zip.nvl reads the file into the lazy work block while computing CRC-32, deflates into the second half with cap size - 1, and writes a method 8 entry only when the compressed size is strictly smaller than the original; tiny files at or below 1 KiB, files over 1 MiB, random/already-compressed data and attempts that hit the cap or probe budget stay stored as method 0, so a compressed entry never grows above the stored size. Local and central headers carry the correct method, CRC-32, compressed size, uncompressed size and offsets; zr_csize and zr_usize are stored separately. Method 0 (stored) and method 8 (deflate) ZIPs are read through kernel modules inflate.nvl (raw DEFLATE: stored, fixed Huffman, dynamic Huffman and back references, 8 MiB per-entry output cap) and zipread.nvl (end of central directory, central directory walk, names, sizes, offsets, CRC-32, skip directories). Password-protected ZIPs, methods 9 and above, multi-disk and ZIP64 archives are refused with plain messages. CRC-32 is checked on every extracted entry; unsafe names with .., a leading slash or a drive letter are refused and list skipped entries; nothing is written outside the target folder; disk full is reported plainly. Arrows and Page Up/Down move in the entry list, Enter extracts, Esc backs out or cancels, with a purple 2 px focus ring at 100% and 150%. Existing files are not overwritten.",
              "how": "Open Compress from the desktop, start menu, Launcher or Files (Enter on a .zip). Space marks files, C or F2 asks for an archive name (it adds .zip when missing), Enter opens a ZIP or extracts it, E or X open the chosen-folder prompt, and Esc backs out. Text files compress to much smaller method 8 entries; tiny, random and very large files stay stored."
            },
            {
              "name": "Read",
              "what": "A read-only text viewer that opens plain text files, .epub books and .pdf files in place. The left library browses folders; the right pane shows wrapped text for plain text files (up to 64 KiB) with + and - text size 1x/1.5x/2x, wheel, arrows and scroll bar scrolling, footer file name, line and total wrapped lines, Ctrl+A and Ctrl+C copy up to 4096 bytes, plain read-only messages for cut and paste, and a plain refusal for files over 64 KiB. EPUB mode uses os/kernel/epub.nvl and the ZIP reader (zipread.nvl, inflate.nvl, zip_read_entry_mem): left chapter list from nav or NCX titles else Chapter N, wrapped chapter text with h1/h2 double-size headings, optional author, Chapter N of M, [ and ] chapter steps, Enter to open, Esc to hide the list then close, plain refusals for files over 8 MiB, DRM (META-INF/encryption.xml), missing container/OPF, unreadable spine items, more than 128 spine items and chapters over 256 KiB, and session chapter memory. Images are not drawn in either mode. New in 0.3.73: PDF mode uses os/kernel/pdfbook.nvl, pdfread.nvl and pdftext.nvl. The header shows the document title from /Info /Title or the file name; the left page list shows Page N rows with a current-page * mark, scrollbar and double purple focus ring; the right pane shows Page N of M, optional /Info Author, wrapped page text and a scrollbar, with double purple focus rings at 100%, 125% and 150%. [ and ] step pages, Tab switches list and text, Enter opens the selected page, arrows and Page Up/Down scroll, Home/End go to top and bottom, and Esc hides the list then closes the PDF. Ctrl+A and Ctrl+C copy the current page text through the shared clipboard. The current page is remembered per path for the session in an 8-book RAM table. PDF limits, stated plainly: pages are plain text only; images are not drawn (a mixed text and image page adds a plain [images not shown] note); there is no merged document export; scanned or image-only pages are refused with no extractable text (image-only or scanned page); encrypted PDFs, interactive form fields and bad files are refused with plain messages; vertical fonts and CJK CMaps are refused; base-14 font widths are approximate when a PDF has no /Widths. Files over 8 MiB, decoded streams over 8 MiB, page text over 256 KiB and more than 512 pages are refused plainly.",
              "how": "Open Read from the desktop, start menu or Launcher, or press V on a text file in Files. Enter on .epub or .pdf in Files (or in Read's own library) opens it in Read. In Epub mode use [ ], Tab, arrows, Enter and Esc. In PDF mode use [ ] for pages, Tab for list/text, arrows and Page Up/Down to scroll, Enter to open a page, Esc to hide the list then close, and Ctrl+A then Ctrl+C to copy the current page text."
            },
            {
              "name": "Player",
              "what": "Views PNG and BMP images and plays PCM WAV sound through the AC97 driver. Images are fitted inside the window and can be zoomed and panned. Caps: 1 MiB per image, 1024 pixels per side and 1,048,576 pixels. WAV must be PCM 8-bit or 16-bit, mono or stereo. Other files show open failed: not supported.",
              "how": "Open Player from the desktop, start menu or Launcher, or press Enter on a .png, .bmp or .wav file in Files."
            },
            {
              "name": "Video",
              "what": "Plays uncompressed 24-bit RGB AVI files from Files or its own library, in window kind 22 (720x450). The left library browses folders; the right stage draws frames with the OS's own fb_blit_rgb and fit up to 400%. The overlay shows time, duration, file fps, measured fps and state. Keys: Space play/pause, S or Esc stop, Left/Right seek 1 second, comma and dot step one frame back or forward, Home/End first or last frame, Tab library/stage, and Enter/Backspace/F5/R in the library. Double purple focus rings show on the focused library or stage at 100%, 125% and 150%; the palette stays monochrome with purple only for focus, selection and cursor. The confirmed frame budget is 15 fps (66 ms per frame). Limits, stated plainly: Video plays uncompressed 24-bit RGB AVI only, with no audio, no compressed codecs and no other containers. Files up to 320x240, 8 MiB, 1200 frames and 1..15 fps. There is no playlist, volume control or resume position. Plain refusals: not an AVI video file; unsupported video codec (only uncompressed RGB AVI plays); unsupported colour depth (only 24-bit RGB AVI plays); video is too large (max 320 x 240); no video stream in AVI file; unsupported frame rate (must be 1 to 15 fps); video has too many frames (max 1200); video frame is cut short; AVI file is damaged or has no video frames; video file is too large (max 8 MiB). Files Enter opens .avi, .mp4, .mkv, .mov, .webm and .m4v in Video.",
              "how": "Open Files, select a video file and press Enter, or open Video from the desktop, start menu or Launcher, pick /vid.avi in the library and press Enter. Use Space, S, Left/Right, comma and dot; Tab switches panes."
            },
            {
              "name": "Browser",
              "what": "A small text web browser. Type an address in the address bar and press Enter. It fetches HTTP or HTTPS with the same TLS client, certificate checks and nine pinned roots as the updater. The TLS client offers TLS 1.3 with ChaCha20-Poly1305 or AES-128-GCM and TLS 1.2 ECDHE AES-GCM. It follows a few redirects and shows 404 and 500 as plain messages. HTML is stripped to readable text with common entities decoded; links are listed and numbered under the page. Chunked, Content-Length and close-delimited replies work. The wheel and scroll bar move through the page. Pages are capped at 1 MiB of HTML; rendered text stops at 256 KiB and 64 links are kept. A bad certificate shows the plain line page failed: TLS failed. Alt+Left or Backspace on the page goes back; F1 shows help. A tab bar above the address bar shows open tabs with short titles and marks the active tab. Each tab keeps its own address, loaded page, scroll position, back/forward history and link list; switching tabs restores the page and scroll. Ctrl+T opens a blank tab, Ctrl+W closes the active tab, Ctrl+Tab and Ctrl+Shift+Tab move between tabs, Ctrl+L focuses the address bar, and Ctrl+click or middle-click on a link opens it in a new tab. Closing the last tab opens a fresh blank tab. A window holds at most 8 tabs and all Browser windows hold at most 16 tabs within a 24 MiB cap; when full, the plain line no room for another tab appears and the system keeps running.",
              "how": "Open Browser from the desktop, start menu or Launcher. Type an address or follow a link in the active tab; use the tab bar, its x buttons or the tab keys to manage tabs."
            },
            {
              "name": "Browser tabs",
              "what": "Each Browser window has a tab bar with short tab titles; the active tab is marked. Each tab keeps its own address, loaded page, scroll position, back/forward history and link list, so switching tabs restores the page and scroll. Ctrl+T opens a new blank tab, Ctrl+W closes the active tab, Ctrl+Tab and Ctrl+Shift+Tab move between tabs, and Ctrl+L focuses the address bar. Ctrl+click or middle-click on a link in the links list opens it in a new tab. Closing the last tab opens a fresh blank tab. A window holds at most 8 tabs and all Browser windows together hold at most 16 tabs within a 24 MiB cap; when full, the plain line no room for another tab appears and the system keeps running. Each tab owns one heap block that returns to a Browser free list and is reused when the tab closes.",
              "how": "Click a tab to switch and its x to close it, or use Ctrl+T, Ctrl+W, Ctrl+Tab, Ctrl+Shift+Tab and Ctrl+L. Ctrl+click or middle-click a link in the links list to open it in a new tab."
            },
            {
              "name": "Launcher",
              "what": "The nvll Launcher has two tabs, Home and Apps, and stays a single window. Home shows a big clock and full local date from the OS clock, a greeting that changes with the local hour, a Continue where you left off row of the last four opened apps (one click opens one), and four widgets fed by real OS data: Tasks open count and first open items from /tasks.txt when Tasks is installed, the latest Journal entry from /journal when Journal is installed, System version and latest release, and Storage free space and memory. Missing extensions say not installed and an unchecked release says not checked, never fake numbers. Widgets refresh on open, tab switch, F5 and once a second. The Apps tab is one 3-column paged list of all 17 apps with shared icons: 11 built-in apps and all six extensions in the same tab, with a name search box and installed/not installed labels on extension rows. Enter or click opens an installed app or installs a missing extension; the Install/Remove button or Delete removes an extension after confirmation. Arrow keys and Enter work in both tabs, F2 switches tabs, and the footer shows the installed count and page N/2.",
              "how": "Open Launcher from the desktop icon, start menu or task bar button. Home opens first; press F2 or click Apps for the app list, and F2 again for Home."
            },
            {
              "name": "Task Manager",
              "what": "Built-in Task Manager window with Processes, Performance and About pages, an overview strip of four small monochrome curves and a status bar. Processes lists each running app's open windows with recent CPU percent over a 1 s sample, CPU ticks, heap bytes charged to the app, 512-byte disk read/write sectors, network frame bytes sent/received and window count. Columns sort, the search box filters, selecting a row shows details, and End task asks to confirm before closing every window of that app. Performance shows the CPU curve over time, a heap memory bar, disk activity and network counters from real kernel counters; unmeasured values are left out. About shows the OS version, one 8254-timed processor, usable RAM and heap, uptime and what it reads. Ctrl+Shift+Esc opens or focuses it; it also has a desktop icon, Start menu entry, Launcher cell and task bar button. Ctrl+C/X/V work in the search box. At 150% the table uses compact columns so the details panel fits.",
              "how": "Open Task Manager from its desktop icon, Start menu, Launcher or task bar button, or press Ctrl+Shift+Esc. Click a column header to sort, click the search box or press / or Ctrl+F, select a row for details, and use End task (Enter confirms, Esc cancels). Switch pages with the tabs or Ctrl+Tab/Ctrl+Shift+Tab."
            },
            {
              "name": "Trash",
              "what": "Deleted files and folders wait in the on-disk Trash at /trash and survive Restart. The Trash view lists each item with its name, size and original path (from /...); the list scrolls. Enter or R restores the selected item to its original full path, and folders come back with their contents. If a file with that name exists now, restore refuses with a plain error and leaves the item in Trash. Del inside Trash asks Delete permanently? and removes the item with a confirm; Empty Trash clears everything after one confirm; an empty view shows Trash is empty. Open in Editor, rename, copy, cut and paste are not offered from Trash. Normal browsing hides /trash so trash files are not opened into apps by accident.",
              "how": "In Files press Delete or the Delete button and confirm; the item moves to Trash. Click the Trash button to open the Trash view. Enter or R or the Restore button puts an item back; Delete permanently? or the Delete button removes it for good; Empty Trash clears the whole Trash."
            }
          ]
        },
        {
          "name": "Extensions",
          "items": [
            {
              "name": "How extensions work",
              "what": "Extensions are optional apps that are not installed by default: Tasks, Journal, Today, Search, Board and Tables. The Launcher Apps tab lists every built-in app except Launcher itself, including nvll Wallpaper, plus all six extensions: 18 entries in one list, with each extension labelled installed or not installed. The footer shows 12 built-in apps plus installed extensions. Installed names are saved one per line in /extensions.txt and survive reboot. Installed extensions appear on the desktop, in the start menu and in the Apps list; the list pages when more apps are installed.",
              "how": "Open Launcher, press F2 or click Apps, then select the extension row."
            },
            {
              "name": "Install an extension",
              "what": "Select an uninstalled extension in the Apps list and press Enter or click it, or choose Install. Its name is saved in /extensions.txt, and its desktop icon, start menu row and Apps entry appear. Tasks opens a to-do list, Journal opens daily entries, and so on.",
              "how": "Launcher, Apps tab, select the extension with the arrow keys, then press Enter or click the row or Install."
            },
            {
              "name": "Remove an extension",
              "what": "Select an installed extension in the Apps list and choose Remove or press Delete. It asks first. Removing closes its window and removes its desktop icon, start menu row and Apps entry. Its files stay on disk, for example /tasks.txt, /journal and /board.bmp.",
              "how": "Launcher, Apps tab, select the extension, choose Remove or press Delete and confirm with Enter or click Remove."
            },
            {
              "name": "Tasks",
              "what": "A simple to-do list stored in /tasks.txt. A or N adds an item, Space or Enter marks it done, Delete asks before removing it, and F5 reloads. When Tasks is not installed, the file stays safe on disk. Tasks survives reboot.",
              "how": "Install Tasks from Launcher, Extensions, then open it from the desktop, start menu or Launcher."
            },
            {
              "name": "Journal",
              "what": "Keeps one plain-text entry per day in /journal/YYYY-MM-DD.txt. The left pane lists entries newest first; the right pane edits the selected entry with a 65536-byte (64 KiB) buffer, undo/redo, selection and shared clipboard. Entries over 65536 bytes show the plain line entry too large (max 65536 bytes). Ctrl+N or N creates today's entry, F2 or Ctrl+S saves, F5 refreshes and Delete asks before removing an entry. Removing Journal keeps the entry files.",
              "how": "Install Journal from Launcher, Extensions, then open it and press Ctrl+N to start today's entry."
            },
            {
              "name": "Today",
              "what": "A read-only home dashboard. It shows a greeting based on the local hour, the open task count and the latest journal entry. It reads the same files as Tasks and Journal. If one is not installed its section says so. F5 refreshes the view.",
              "how": "Install Today from Launcher, Extensions, then open it from the desktop, start menu or Launcher."
            },
            {
              "name": "Search",
              "what": "A read-only plain-text search. Type words and press Enter. It walks /, /notes, /journal and their subfolders, reads .txt files, skips system folders and matches case-insensitively. Results show path, line number and matching line, sorted by path then line. Enter opens a result in Read. The cap is 200 results and the footer says stopped at 200 results. Ctrl+C/X/V work in the query box. F5 searches again. Up/Down, wheel, PgUp/PgDn, Home/End and the scroll bar move results.",
              "how": "Install Search from Launcher, Extensions, then open it, type a word and press Enter."
            },
            {
              "name": "Board",
              "what": "A whiteboard drawn with the mouse on a 640x360 canvas. The toolbar holds pen colours (background, white, muted grey and dark purple) and save/load actions. Mouse press, drag and release draw straight segments. Save writes /board.bmp as a real 24-bit BMP; Load reads it back.",
              "how": "Install Board from Launcher, Extensions, then open it, pick a colour and drag on the canvas."
            },
            {
              "name": "Tables",
              "what": "A CSV spreadsheet editor. Start with a file list (folders first, then .csv files). Enter or F2 edits the selected cell; Enter confirms and Esc cancels. A adds a row at the end, D deletes the selected row after a confirm (the header row is protected), and S sorts by the selected column. Ctrl+S saves back to the same .csv; F2 saves when the table is dirty. The footer shows a cell view line with the full value of the selected cell and a position counter; Shift+Left and Shift+Right scroll the focused cell in 8-character steps, and Enter/F2 opens a wide edit input across the window. Limits: 64 KiB file, 128 rows including header, 8 columns and 120 bytes per cell. Quoted fields may contain commas and escaped quotes, but not line breaks. Columns have equal width; the grid itself does not scroll sideways, but the cell view line and horizontal table scroll of the focused cell show and edit the full value.",
              "how": "Install Tables from Launcher, Extensions, then open a .csv file from its file list."
            }
          ]
        },
        {
          "name": "Safe updates",
          "items": [
            {
              "name": "update check",
              "what": "Reads os/stable-os.json over HTTPS and compares the latest version with the running version. It prints the manifest URL, latest version and ISO size, then you have X, latest is Y or up to date. A manifest without a usable 64-hex sha256 is refused with could not read the manifest: the manifest has no 64-hex sha256= line. Connect the network card and run dhcp first if needed.",
              "how": "Open Terminal and type update check."
            },
            {
              "name": "update download",
              "what": "Fetches the latest ISO from the public site into a temporary file on disk, prints progress, computes the SHA-256 of the file on disk and compares it with the manifest. A match prints hash matches the release manifest and saves /nvll-<version>.iso. A mismatch prints update failed: bad hash, deletes the download and leaves the disk unchanged. A bad or missing manifest hash is refused before download.",
              "how": "Open Terminal and type update download."
            },
            {
              "name": "update apply",
              "what": "Rechecks the downloaded image before writing: after a restart the in-memory verified marker is gone, so apply reads the release manifest again over HTTPS, finds /nvll-<version>.iso and requires the manifest size, the manifest SHA-256 and a newer version. It writes marker NVLL.FLG, backs up the old kernel, hash and loader as NVLL.OLD, NVLLO.SHA and BOOTX64.OLD, writes the new kernel as NVLL.NEW, verifies NVLL.NEW against NVLL.SHA on disk, stages the new boot loader as BOOTX64.NEW, then swaps NVLL.NEW into NVLL.KER, NVLLN.SHA into NVLL.SHA and BOOTX64.NEW into BOOTX64.EFI, and deletes the marker. It prints apply the new system is on the disk; the files are untouched and reboot to finish. It refuses a missing file, bad size, bad hash, an older image, no network or an unknown clock, with a plain line and without writing. The update command checks, downloads, verifies and offers to apply in one flow.",
              "how": "Open Terminal and type update apply, now or after a restart, then reboot. The command update runs the whole flow."
            },
            {
              "name": "Backup and fallback",
              "what": "The loader checks NVLL.KER against NVLL.SHA before starting the kernel. If the current kernel is missing or the hash fails, it starts NVLL.OLD and shows last update failed: old version is running. If NVLL.FLG, NVLL.NEW, NVLLN.SHA or a temp file remains from a cut-short apply, and NVLL.NEW still matches the hash in NVLLN.SHA, the loader finishes the swap on that boot, starts the new kernel and shows last update finished: new version is running. If the new kernel is missing or fails its hash, it drops NVLL.NEW and NVLLN.SHA, clears the flag, boots the old version and shows last update failed: old version is running. A clean boot deletes the marker. Rerun update check, update download and update apply to finish an update only after a failure; a finished swap lands on the new version.",
              "how": "Read the line at the top of the desktop or on the console. If it says the update finished, the new version is running. If it says the update failed, reboot and run the update again."
            },
            {
              "name": "Update messages",
              "what": "Plain messages in Terminal: manifest ... latest is X, ISO N bytes; update you have X, latest is Y; update up to date: you have X, latest is X; update hash matches the release manifest; update failed: bad hash; apply no verified image: run update download first; apply the verified file is gone: run update download again; and the loader lines last update failed: old version is running, last update finished: new version is running and last update incomplete: old version is running.",
              "how": "Read the Terminal output or the line at the top of the desktop."
            }
          ]
        },
        {
          "name": "Known limits",
          "items": [
            {
              "name": "Editor and text caps",
              "what": "Editor, Notes and Read stop at 64 KiB (65536 bytes) per file and show a plain message past the cap. Journal uses a 64 KiB buffer with its own 640 KiB undo pool. The shared clipboard keeps 8 entries of up to 4096 bytes in RAM only, cleared on reboot and never written to disk, and Editor and Notes undo history uses a 640 KiB pool, so a nearly full 64 KiB file keeps about 9 undo steps. Other apps have their own caps: Browser 1 MiB of HTML, 256 KiB of rendered text and 64 links, Tables 64 KiB / 128 rows / 8 columns / 120 bytes per cell, Search 200 results. Long lines scroll horizontally in Editor; Read wraps text.",
              "how": "Keep files at or under 65536 bytes, or split large text into smaller files. Read opens text up to 64 KiB."
            },
            {
              "name": "Browser tab limits",
              "what": "A Browser window holds at most 8 tabs and all Browser windows together hold at most 16 tabs within a 24 MiB cap. Each tab has 1 MiB of HTML, 256 KiB of rendered text and 64 links. Closing a tab returns its block to a Browser free list and new tabs reuse it; the kernel heap high-water mark does not shrink. When the cap is reached a new tab shows the plain line no room for another tab and the system keeps running.",
              "how": "Close a tab with Ctrl+W or its x to free room. Use Ctrl+T for a blank tab, Ctrl+Tab or Ctrl+Shift+Tab to switch, and Ctrl+click or middle-click a link to open it in a new tab."
            },
            {
              "name": "Files tabs, search and preview limits",
              "what": "A Files window holds at most 8 tabs. Each tab's search query is at most 40 bytes. The preview pane is read-only: it shows up to the first 4096 bytes (4 KiB) of a text file, wrapped to the pane width, and shows not text for binary or unreadable files. The preview pane takes the full window width when the window is narrower than 480 px. Tab search filters names in the active folder only, not file contents."
            },
            {
              "name": "Keyboard and input limits",
              "what": "The keyboard layout is US English only; there is no layout switch. Keyboard, mouse and timer are polled, not interrupt driven. The desktop has 12 window slots. Files, Editor, Notes, Terminal, Browser and the extensions allow several windows at once; About, Settings, Compress, Read, Player and Launcher stay single. When all 12 slots are full, a new window shows no room for another window. The memory-out path for a new window was not forced in QEMU. Desktop icons are fixed in place. A middle click on a Browser link opens it in a new tab; elsewhere it does nothing. A Browser window holds at most 8 tabs and all Browser windows hold at most 16 within 24 MiB. Snapped windows use the desktop above the task bar; at 150% a half is 341x476 logical pixels and a quarter is 341x238, and on small screens snapped sizes clamp to at least 1 px.",
              "how": "Use the US layout and the printed shortcuts. Use New window, Shift+click a desktop icon or open again from Launcher for another window of the same app; close another window to free a slot."
            },
            {
              "name": "Network and TLS limits",
              "what": "There is no Wi-Fi and no wireless driver. The PCnet-FAST III card stalls after one received frame, so use Intel PRO/1000 MT Desktop or e1000. The TLS client uses nine pinned roots and speaks TLS 1.3 (ChaCha20-Poly1305 or AES-128-GCM, x25519 or P-256) and TLS 1.2 (ECDHE secp256r1 with AES-128/256-GCM and SHA-256/384). It does not implement TLS 1.3 AES-256-GCM-SHA384, HelloRetryRequest, CBC or RSA key exchange. Certificate chains stop at 16 certificates and 48 KiB, handshake messages at 49,152 bytes and the transcript at 81,920 bytes. The CRL fetcher buffers 16 KiB and 64 serials, so a 1.2 MB DigiCert CRL is not decoded; the Browser does not fetch CRLs. It does not do OCSP, Certificate Transparency, session resumption or 0-RTT, and it speaks HTTP/1.1 only. ECDSA P-521 and RSA keys over 8192 bits are refused with a plain message. The certificate clock comes from a plain HTTP Date header. The crypto has no constant-time guarantee and no fuzzing. TCP handles one connection at a time with no window scaling or reassembly beyond a contiguous stream.",
              "how": "Use an e1000 adapter. Ordinary public HTTPS sites load; unsupported suites, over-limit chains or untrusted roots are refused by name."
            },
            {
              "name": "Tables and display limits",
              "what": "Tables uses equal-width columns and clips long cell text at both 100% and 150%; there is no horizontal table scroll. Display resolution is chosen by firmware (1024x768 when listed, otherwise the firmware mode such as 1280x800). Only 100% and 150% scale are offered. There is no display or keyboard layout setting.",
              "how": "Shorten long cell text, or use another app for wide data. Use 150% for larger text."
            },
            {
              "name": "Install and storage limits",
              "what": "nvlfs has no journal, permissions or timestamps and is capped at 64 MiB. A memory disk is 8 MiB and loses files at reboot. Install rewrites the whole disk with a fixed layout: an 8 MiB FAT16 EFI system partition and nvlfs in the rest. There is no way to keep an old file system across install; only update apply keeps files. The ATA driver is PIO on the primary master, LBA28 only; no AHCI or SATA. Legacy BIOS does not boot the ISO; it is UEFI only.",
              "how": "Use a 64 MiB or larger disk on the IDE primary master for installs and updates."
            },
            {
              "name": "Tested and untested paths",
              "what": "QEMU with OVMF is the tested path. The VirtualBox steps are written but not tested here for the current builds; the owner booted 0.1.0 on VirtualBox 7.2.18 with EFI on and 256 MB. The 1280x800 firmware fallback is proven with a test build that skips 1024x768 in QEMU OVMF, not on a real machine whose firmware omits the mode. NTP proof used a local NTP responder because the build sandbox blocked outbound UDP 123, so a live public NTP server was not contacted. Update download/apply was proven end-to-end on installed disks from 0.3.39 to 0.3.41, from 0.3.41 to 0.3.43, and on the current release from 0.3.43 to 0.3.64, 0.3.62 to 0.3.64, 0.3.73 to 0.3.74, 0.3.74 to 0.3.75, 0.3.75 to 0.3.76 and 0.3.76 to 0.3.77 (at 150%) and 0.3.77 to 0.3.78 (at 125%). Older releases were not re-run separately. In 0.3.64 and later, update apply can run after a restart: it reads the manifest again and rechecks size and SHA-256. Older installed versions still need update apply in the same session as update download. Update download and apply were not re-run for 0.3.66; the latest proven update paths end at 0.3.64.",
              "how": "Use the tested QEMU path for the most proven setup, and treat VirtualBox and real-hardware fallbacks as untested."
            },
            {
              "name": "Task Manager readings",
              "what": "Task Manager reads CPU ticks measured around each app's draw, click, key, wheel and open calls over 1 s samples, heap bytes charged through kmalloc, 512-byte block read/write sectors, Ethernet frame bytes and window counts. The Performance page also has a small Speed block above the curves: last boot ms, slowest recent window open ms with the app name (max of the last 8 opens) and used/free/total heap in KiB. F5 refresh also rewrites /speed.txt.",
              "how": "Open Task Manager and read the Performance and About pages; the About page lists what is read and what is left out. In Settings About read Last boot, Used memory and Free memory; open /speed.txt in Files to see boot_ms=, mem_total_kib=, mem_used_kib=, mem_free_kib=, slowest_open_ms= and slowest_app=."
            },
            {
              "name": "Desktop limits",
              "what": "At most 4 desktops can be open at a time. Session restore keeps at most 8 windows even though 12 window slots exist live across all desktops. An empty extra desktop is removed when you switch away from it, so it is not kept as a dead desktop.",
              "how": "Switch away from an empty extra desktop to remove it; desktop 1 stays. Close windows to free slots before opening more."
            },
            {
              "name": "Files split panes and disk map limits",
              "what": "Each Files window has two panes, and each pane holds at most 8 tabs with a 40-byte search query. The disk map draws two levels only: root entries and their direct children, with at most 96 nodes and labels only on rectangles wide enough for the name. Empty folders show as small plain boxes. A Files window below 300x160 logical pixels for the map area shows a plain list of the top 12 folders by size instead of rectangles. The map is read-only and resizes with the window.",
              "how": "Use F9 in Files, F6 or Shift+F6 in split view, and the Map button or command palette command 30 Files map."
            },
            {
              "name": "Sites limits",
              "what": "Sites keeps at most 16 sites and 64 KiB for one index.html. The title is at most 48 characters and the slug uses lower case letters, digits and dashes with a base of at most 24 characters and a full slug of at most 28. There is one starter template, one page per site and no asset folders or uploads. It edits plain text HTML only, with no WYSIWYG view; Preview shows the saved file in Browser and is refused while the editor has unsaved changes. meta.txt holds only title, created and updated; rename changes the title only and never the folder slug. At the site limit, a too-big file, a bad name or a full disk Sites shows a plain message and changes nothing.",
              "how": "Keep each site to one HTML file at or under 65536 bytes and at most 16 sites. Save before Preview, and delete an old site to make room."
            },
            {
              "name": "ZIP compression limits",
              "what": "Compress writes only fixed Huffman blocks with greedy LZ77 (32 KiB window, hash chains, max chain 32); there is no dynamic Huffman and no lazy matching. Files at or below 1 KiB and files over 1 MiB (def_max_in = 1,048,576) are stored without trying deflate, and a deflate attempt that reaches its output cap or def_max_probes = 500,000 probe budget falls back to stored. Method 8 is written only when it is strictly smaller than stored, so a compressed entry never grows above the stored size. Files over 8 MiB are still refused on extraction. Standard unzip -t reads OS-made ZIPs; the reader and extractor, entry list, (2) clash names, safe names, disk-full handling and keyboard paths are unchanged.",
              "how": "Compress normal text files up to 1 MiB to get method 8 entries. Small, random, already-compressed or over-1-MiB files stay stored by design. Use a standard unzip tool to test an archive made by the OS."
            },
            {
              "name": "EPUB limits",
              "what": "EPUB books are read in place with an 8 MiB file cap, at most 128 spine items and at most 256 KiB of text per chapter, each refused with a plain message. DRM is detected by the presence of META-INF/encryption.xml and refused as DRM-protected EPUB not supported. Missing container.xml or OPF and missing/unreadable spine entries are refused plainly. Images are not drawn; a mostly-image chapter shows the plain note [This chapter is mostly images.]. Chapter titles come from simple nav XHTML anchors or NCX navPoints, else Chapter N. The open chapter per book is remembered for the session only in an 8-book RAM table and clears on reboot. The book file is never written and nothing is extracted to disk.",
              "how": "Keep EPUBs at or under 8 MiB, up to 128 spine items and chapters at or under 256 KiB of text. Use non-DRM EPUBs and return to the same book during the session to continue where you left off."
            },
            {
              "name": "Home limits",
              "what": "Recent files are kept in memory for the session only, like Launcher recent apps, and are cleared on reboot. Done today is the checked task count in /tasks.txt because tasks have no per-task date. The Recent files card hides when empty, each Today line hides when there is nothing to show, and the Sites 3/16 line appears only when Sites has at least one site. Card clicks and the On/Off buttons were host-checked, while QEMU used the keyboard.",
              "how": "Reopen files from Editor, Notes or Files to fill Recent files again after a reboot. Use F5 in Home to reload the card numbers."
            }
          ]
        }
      ],
      "history": [
        {
          "version": "0.3.78",
          "date": "2026-12-20",
          "title": "Boot update recovery, growing password wait, and lock gaps closed at 125%/150%",
          "summary": "nvll OS 0.3.78 finishes an interrupted update at boot, makes the wrong-password wait grow, and closes the last lock gaps at scale. If a cut leaves NVLL.NEW and NVLLN.SHA on disk matching, the loader finishes the swap on that boot, starts the new version and says last update finished: new version is running; if the new kernel is missing or fails its hash, it drops the temp files, clears the flag, boots the old version and says last update failed: old version is running. The first three wrong passwords have no wait; then the wait grows 30, 60, 120 seconds and stays at 120 seconds, with the countdown on screen. The 5-minute idle lock was waited out at 125% and 150%, and the recovery-code screen with countdown was shown at 125%. Host suite: 105 passed.",
          "points": [
            "Boot update recovery in the loader: with NVLL.NEW and NVLLN.SHA on disk and the hash matching, the loader swaps kernel and hash, deletes NVLL.NEW/NVLLN.SHA, boots the new version and shows last update finished: new version is running. With NVLL.NEW missing or failing its hash it drops NVLL.NEW, NVLLN.SHA and BOOTX64.NEW, clears NVLL.FLG, boots NVLL.OLD (or current) and shows last update failed: old version is running. Host tests 112_update_boot cover both decisions; QEMU killed the guest at the swap point, then booted 0.3.78 with files kept, and both failure paths booted the old 0.3.77 with the failed line.",
            "Growing wrong-password wait: first three wrong passwords or recovery codes have no wait; then the lock screen waits 30 s, 60 s, 120 s and stays at 120 s until a right password, a recovery-code reset or a reboot. Waiting out a wait keeps the count; the countdown still shows on screen. The wait and count are RAM-only, so a reboot clears them. Host test 113_lock_wait_grow covers the schedule; QEMU screens at 100%, 125% and 150% show Wait 30/29, and at 125% the growth run shows Wait 60, Wait 120 and Wait 120 again.",
            "Lock gaps at scale: real 5-minute idle lock waited out in QEMU at 125% (serial lock idle 306177 ms waited 300,000 ms; unlocked screenshot 20:35:08, locked 20:35:33) and 150% (lock idle 306577 ms waited 300,000 ms; unlocked 20:35:10, locked 20:35:35); recovery-code screen and countdown shown at 125% (Wait 29 then 27).",
            "Host tests: 105 passed, 0 failed, including updated 110_lock_retry and 111_lock_recovery and new 112_update_boot and 113_lock_wait_grow.",
            "Build: .nvl code lines 64,455; 3,553 functions; kernel 6,004,224 bytes compressed 1,237,385 bytes; ISO 10,067,968 bytes SHA-256 6da0f60b27c9b95a2fbe3e65a0834c0876961954553a9265846eabe95d77cb2e; version 0.3.78 in ver.nvl, kernelboot.nvl, desktop.nvl and browserfetch.nvl.",
            "Limits: QEMU OVMF 1024x768 only; update-recovery QEMU proof used a 0.3.77 disk with the 0.3.78 loader in place (a disk updated from 0.3.77 keeps the old loader for that update; 0.3.78 stages the loader for later updates); the wait is RAM-only and a reboot clears it; old 0.3.76 /lock.txt files have no recovery until changed; VirtualBox and real hardware were not tested."
          ]
        },
        {
          "version": "0.3.77",
          "date": "2026-12-20",
          "title": "Lock and power at 125%/150%, real 5-minute idle lock, retry delay and recovery code",
          "summary": "nvll OS 0.3.77 makes the lock screen and Power menu solid at 125% and 150%, waits out the real 5-minute idle lock in QEMU, and adds password safety. The lock screen layout fits fully at both scales with Forgot password visible; Win+L locks, a wrong password is refused, and the right one unlocks at 125% and 150%. Restart restores the desktops, windows and files, and Shut down exits cleanly with /session.txt cleared, at both scales. The real 5-minute idle lock was waited out at 100% with no input; the serial log printed lock idle 306488 ms waited 300,000 ms and screenshots showed the desktop unlocked just before 5 minutes and the lock screen after. After 3 wrong passwords the lock screen waits 30 seconds and shows the remaining seconds. A one-time 12-hex recovery code is shown when a password is set, stored only as a salted SHA-256 hash in /lock.txt; Forgot password accepts it, refuses a wrong code plainly, lets the user set a new password and shows a new code. The 0.3.76 to 0.3.77 update path is proved at 150%.",
          "points": [
            "Lock and power at 125% and 150%: fresh installed 0.3.77 disks with scale=125 or scale=150 and a password. Boot started locked and the lock screen fit inside 1024x768 with the Forgot password button and footer full; a wrong password was refused, the right one unlocked, and Win+L relocked with Tab reaching Forgot password. Start menu Restart rebooted to 0.3.77 (two boot banners) and restored desktop 2 (Terminal) and desktop 1 (Files and Terminal); Start menu Shut down exited QEMU rc 0, cleared /session.txt, and kept /keep125.txt, /desk2.txt and /shut125.txt (125%) or /keep150.txt, /desk2.txt and /shut150.txt (150%).",
            "Real 5-minute idle lock: fresh installed 100% disk with lock_idle=1 and password idlepass; unlocked once, then no input. Serial log: lock idle 306488 ms waited 300,000 ms. Screenshots at 19:30:28, 19:30:34 and 19:30:37 showed the desktop unlocked; 19:30:39 and 19:30:42 showed the lock screen, proving it did not lock early.",
            "Retry wait: after 3 wrong passwords the lock screen shows Too many wrong tries. Wait N seconds... with remaining seconds (29 and 27 captured), refuses the right password during the wait (Wait 21 captured), and unlocks after the wait ends. The wait is RAM-only and resets on lock, unlock or expiry.",
            "Recovery code: setting password swordfish in Settings showed one-time code 1cd3 55b8 39c0; /lock.txt was 230 bytes with salt/hash/rsalt/rhash and no plain password or code. Win+L, Forgot password: wrong code deadbeefdead refused with Wrong recovery code; right code accepted; new password newpass1 typed twice; new code 1930 9e8e df84 shown once and Enter unlocked. Old password was refused and new password unlocked; /lock.txt hashes verify newpass1 and 19309e8edf84 only.",
            "Host tests: 103 passed, 0 failed, including 86_lock updated for the lock screen and new 110_lock_retry and 111_lock_recovery.",
            "Build: .nvl code lines 64,377; 3,551 functions; kernel 6,002,688 bytes compressed 1,237,076 bytes; ISO 10,063,872 bytes SHA-256 ac7217c1f0464e8829a6a585406bd5251238d6c29f93752df3a2069f3c48d59b; version 0.3.77 in ver.nvl, kernelboot.nvl, desktop.nvl and browserfetch.nvl.",
            "Limits: QEMU OVMF at 1024x768 only; idle lock, retry wait and recovery code flow proved at 100%, lock/power proved at 125% and 150%, recovery screens also checked at 150%; 125% recovery/error layout and idle lock at 125%/150% not proved; retry wait is RAM-only; old 0.3.76 /lock.txt files have no recovery until changed; VirtualBox and real hardware were not tested.",
            "Update path proved in QEMU with e1000 at 150%: installed 0.3.76 from the published ISO (10,053,632 bytes, SHA-256 441880c3...) on a fresh 64 MiB disk with /settings.txt scale=150 tz=0, /keep77.txt and a note /notes/update77.txt created in 0.3.76 Terminal. update check saw latest 0.3.77 (ISO 10063872 bytes); update download saved /nvll-0.3.77.iso matching SHA-256 ac7217c1f0464e8829a6a585406bd5251238d6c29f93752df3a2069f3c48d59b; update apply re-hashed the ISO, wrote NVLL.NEW (1237076 bytes), verified it and swapped it. Cold boot with no ISO or network card showed nvll OS 0.3.77 (64,377 .nvl lines), Settings Display showed Scale 150%, Terminal showed settings.txt, keep77.txt, notes/ and nvll-0.3.77.iso, and cat /notes/update77.txt printed 0.3.77 note survives at 150. Host checks confirmed /settings.txt, /keep77.txt and /notes/update77.txt byte-identical before and after, and the downloaded ISO matched the final and live ISO."
          ]
        },
        {
          "date": "2026-12-20",
          "version": "0.3.76",
          "title": "Video snap layout, power proof and lock screen password",
          "summary": "nvll OS 0.3.76 closes the remaining layout and proof gaps from pieces 71 and 72. Video uses a responsive layout module so a half-width snapped window at 100%, 125% and 150% keeps its time/duration/fps overlay and bottom status bar fully inside, frames keep advancing on left and right halves, and a single full-width Video window at 150% now fits with a one-line overlay. The Start menu Restart and Shut down paths and the Win+K power palette were proved in QEMU with session restore, the 0.3.76 boot banner and clean power-off. The lock screen has a plain password field in Settings stored only as a salted SHA-256 hash in /lock.txt: Win+L locks, a wrong password is refused with plain text, the right one unlocks, Restart keeps the password, and with no password Win+L only hides the screen. Files routing was proved at 125% and 150% for .png and .wav in Player, .txt in Read via V, .csv in Tables, .zip in Compress and .avi in Video.",
          "points": [
            "New pure kernel module os/kernel/videolayout.nvl: library width 190 px when the app area is at least 560 px, 140 px from 440 to 559 px and hidden below 440 px; one-line overlay at 424 px or wider, two lines from 240 px, four lines below; adaptive footer and verified fit. Video window kind 22 uses it for snapped left/right halves and full width",
            "Video snap proof at 100%, 125% and 150%: snapped left and right halves keep the time, duration and fps overlay and the bottom status bar inside the window; frame pixel diffs proved advancing frames on both halves at every scale (75,071/75,061 changed pixels at 100%; 145,512/145,465 at 125%; 138,626/140,164 at 150%). A single full-width Video window at 150% shows a one-line overlay and full footer inside (304,398 changed pixels between frames)",
            "Power menu proof in QEMU at 100%: Start menu Restart rebooted the machine and session restore brought back two desktops, Files, Terminal and a Notes window with /notes/power76.txt open; the second boot printed nvll OS 0.3.76 and Settings About showed 0.3.76. Start menu Shut down powered the machine off cleanly (QEMU exited with code 0); host checks confirmed /keep76.txt, /notes/power76.txt and /shut76.txt were intact and /session.txt was cleared. Win+K command palette Restart and Shut down repeated the same path with its own session restore and clean power-off",
            "Lock screen password: Settings section 5 Lock screen has a plain password field (asterisks as typed) that sets, changes or removes a 4 to 31 character password. /lock.txt is 120 bytes with header nvll-lock 1, a 16-byte random salt as 32 hex chars and SHA-256(salt bytes + password bytes) as 64 hex chars; no plaintext password is stored. Win+L locks; a wrong password shows Wrong password; the right one unlocks; with no password set the screen says No password set: Win+L only hides the screen and Enter unlocks. After Restart the desktop started on the lock screen and the same password unlocked; /lock.txt was byte-identical",
            "Files routing at 125% and 150%: from Files, Enter opened .avi in Video, .png in Player, .wav in Player, .csv in Tables and .zip in Compress; V opened .txt in Read (Files Enter on .txt still opens Editor by design). Serial logs recorded speed open Video, Player, Player, Read, Tables and Compress at both scales",
            "Tests: host suite 101 passed, 0 failed, including new 108_video_snap_layout (real snap rectangles at 100/125/150 and pure videolayout checks) and 109_lock_code (lock rules, hash, round trip, wrong/right password, no password, change, remove and length limits)",
            "Build: .nvl code lines 63,747; 3,513 functions; kernel 5,950,464 bytes compressed 1,227,888 bytes; ISO 10,053,632 bytes SHA-256 441880c3581af0d05254473462f1e8f659ee6ca1247f8a27f9a2dae4f96c9c8a; version 0.3.76 in ver.nvl, kernelboot.nvl, desktop.nvl and browserfetch.nvl",
            "QEMU smoke at 100%, 125% and 150%: Files, Editor, About, Terminal, Settings, Notes, Compress, Read, Player, Video, Browser, Task Manager, Wallpaper, Sites, Home and Tables opened from the Start menu at all three scales; Launcher was already open at boot and focused",
            "Limits: QEMU with OVMF at 1024x768 only; power and lock proofs at 100% only; 5-minute idle lock not waited out; no password recovery or retry delay; no audio in Video and the QEMU test had no AC97 card, so .wav opened in Player but showed audio device not found; VirtualBox and real hardware were not tested",
            "Update path proved in QEMU with e1000 at 125% and 100%: installed 0.3.75 from the published ISO (SHA-256 53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc), kept /keep76.txt, /keep2.txt and /settings.txt (scale=125 or scale=100, tz=0); update check saw latest 0.3.76 (ISO 10053632 bytes); update download saved /nvll-0.3.76.iso with matching SHA-256 441880c3581af0d05254473462f1e8f659ee6ca1247f8a27f9a2dae4f96c9c8a; update apply verified NVLL.NEW 1227888 bytes and swapped it; cold boot printed nvll OS 0.3.76 (63747 .nvl lines), kept keep76.txt, keep2.txt and settings.txt byte-identical, showed Settings Display 125% on the 125% disk and 100% on the 100% disk, and the downloaded ISO matched the manifest and live site ISO"
          ]
        },
        {
          "date": "2026-12-20",
          "version": "0.3.75",
          "title": "Shortcut sheet and two Video windows",
          "summary": "nvll OS 0.3.75 ships the polish from pieces 71 and 72. Settings section 7 Shortcuts shows a scrollable reference sheet of 138 shortcuts in 9 groups (147 display rows). Video can keep up to two windows open at once and a third open shows two Video windows at most. Files now routes .webm to Video, and .webm and .mkv show the plain refusal open failed: not an AVI video file. The look stays monochrome with purple only for focus, selection and cursor. Video limits stay: uncompressed 24-bit RGB AVI only, no audio, no compressed codecs, no other containers, no playlist or volume.",
          "points": [
            "Shortcuts sheet: os/kernel/shortcutrules.nvl drives Settings section 7 Shortcuts with 138 shortcuts in 9 groups (Windows, Desktops, Text boxes, Files, Read and EPUB, Video, Palette, Clipboard, Power) and 147 display rows; Up/Down, PgUp/PgDn and Home/End scroll, Esc closes, and purple is only for focus, selection and cursor",
            "Video windows: up to two Video windows stay open at once, each with its own context; a third open shows two Video windows at most",
            "Files routing: .webm now goes from Files to Video, and .webm and .mkv show open failed: not an AVI video file in plain words",
            "Video limits unchanged: uncompressed 24-bit RGB AVI only (max 320x240, 8 MiB, 1200 frames, 1..15 fps), no audio, no compressed codecs, no other containers, no playlist, volume or resume position",
            "Tests: host suite 99 passed, 0 failed, including 107_shortcuts (138 shortcuts, 9 groups, all key codes handled)",
            "Build: .nvl code lines 63,583; 3,496 functions; kernel 5,935,104 bytes compressed 1,225,082 bytes; ISO 10,051,584 bytes SHA-256 53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc; version 0.3.75",
            "QEMU fresh-disk smoke at 100%, 125% and 150%: Settings page 7 Shortcuts opened and scrolled (top, down, PgDn, End, Home); Video played /vid.avi and opened a second Video window; Files sent cw.webm and ak.mkv to Video and both showed open failed: not an AVI video file. At 150% the single full-width Video overlay is clipped but frame diffs proved playback",
            "Limits: not every shortcut row was pressed in QEMU; VirtualBox and real hardware were not tested; all QEMU runs used OVMF at 1024x768",
            "Update path proved in QEMU with e1000: installed 0.3.74 from the published ISO, kept /keep75.txt, a /notes/keep75.txt note, two desktops in /session.txt with Files, Notes and Terminal, scale=125 in /settings.txt and a Trash item at /trash/t1; update check saw latest 0.3.75 (ISO 10051584 bytes); update download saved /nvll-0.3.75.iso with matching SHA-256 53ea35bc7efb825e971f3d176880412a4005b88c5364cb4c1a3e8d4a6c00f9cc; update apply verified NVLL.NEW 1225082 bytes and swapped it; Restart saved the session; cold boot 0.3.75 (63583 .nvl lines) kept keep75.txt, the note, both desktops and their windows, scale=125 and the Trash item; the downloaded ISO matched the live site ISO"
          ]
        },
        {
          "date": "2026-12-20",
          "version": "0.3.74",
          "title": "Video app",
          "summary": "nvll OS 0.3.74 adds the Video app. Video opens uncompressed 24-bit RGB AVI files from Files or its own library, draws frames with the OS's own drawing, plays at a steady rate, and shows a small overlay with time and measured fps. Space plays or pauses, S stops, Left and Right seek one second, comma and dot step one frame, and Tab switches the library and stage. Double purple focus rings show at 100%, 125% and 150%. The confirmed frame budget is 15 fps (66 ms per frame). Video plays uncompressed 24-bit RGB AVI only, with no audio, no compressed codecs and no other containers; files cap at 320x240, 8 MiB, 1200 frames and 1..15 fps. Bad files show a plain message with the reason.",
          "points": [
            "New pure kernel module os/kernel/videoplay.nvl: AVI RIFF parser for uncompressed 24-bit BI_RGB frames, frame offset table, BGR to 0xRRGGBB conversion, fit percent up to 400%, plain refusal text and the play/pause/stop/seek/step state machine",
            "Confirmed frame budget 15 fps (66 ms per frame); at most 320x240, 8 MiB, 1200 frames and 1..15 fps; files over 8 MiB are refused with video file is too large (max 8 MiB)",
            "Video UI: window kind 22 (720x450), library browsing folders, stage drawing with fb_blit_rgb, overlay with time, duration, file fps, measured fps and state, Space/S/Left/Right/comma/dot/Home/End/Tab keys, double purple focus rings at 100%, 125% and 150%, monochrome palette with purple only for focus, selection and cursor",
            "Files Enter opens .avi, .mp4, .mkv, .mov, .webm and .m4v in Video; desktop icon, start menu row, Launcher entry, task manager and speed names, session name video and nvll-video icon added",
            "Plain refusals: not an AVI video file; unsupported video codec (only uncompressed RGB AVI plays); unsupported colour depth; video too large; no video stream; unsupported frame rate; too many frames; video frame is cut short; AVI file is damaged or has no video frames; video file is too large (max 8 MiB)",
            "Tests: new tests/cases/106_video covers AVI parse, pixels, fit, refusals and the play state machine; updated app count tests; host suite 98 passed, 0 failed",
            "Build: .nvl code lines 62,952; 3,468 functions; kernel 5,882,880 bytes compressed 1,209,500 bytes; ISO 10,035,200 bytes SHA-256 2caafb5001a9bd4d679bd135774ffa20c80bd06e8289c5d30bdc19c12dc6c203; version 0.3.74",
            "QEMU proof at 100%, 125% and 150% on fresh installed 64 MiB disks: opened /vid.avi from Files at all three scales and from the Video library at all three scales; measured 15.0 fps; play, pause, stop, seek and one-frame step proved; double purple focus rings on library and stage; Player PNG and Player WAV (AC97 capture, 86,095 stereo frames, peak 11999, RMS 8476) re-run at 100%",
            "Refusals proved in QEMU: codec at 100%/125%/150%, not AVI, damaged AVI and cut-short frame at 100%, and oversized 8,388,609-byte /big.avi refused with video file is too large (max 8 MiB)",
            "Limits: Video plays uncompressed 24-bit RGB AVI only, with no audio, no compressed codecs and no other containers; no playlist, volume or resume position",
            "Update path proved in QEMU with e1000: installed 0.3.73 from the published ISO, wrote /keep74.txt, ran update check, update download (10035200 bytes, SHA-256 2caafb5001a9bd4d679bd135774ffa20c80bd06e8289c5d30bdc19c12dc6c203 matched manifest), update apply (NVLL.NEW 1209500 bytes verified and swapped), then cold booted 0.3.74 with no ISO or network; about showed 0.3.74 with 62,952 .nvl lines and keep74.txt and nvll-0.3.74.iso survived"
          ]
        },
        {
          "date": "2026-12-20",
          "version": "0.3.73",
          "title": "Read PDF files in place",
          "summary": "Read now opens .pdf files in place from Files or Read's own library. os/kernel/pdfbook.nvl holds the PDF reading state machine: page count and current page, open/step/load/close, /Info /Title and /Info /Author text (including UTF-16BE) with file-name fallback, an 8-book RAM session table, plain refusal messages and image-only text errors. os/kernel/pdfread.nvl, os/kernel/pdftext.nvl and os/kernel/pdfbook.nvl handle syntax, stream filters, page content assembly, font encodings and text extraction; Read draws a page list on the left and wrapped page text on the right, with Page N of M, header title, optional author, double purple focus rings, page stepping, scrolling, session restore and Ctrl+A/C copy of the current page. Read also keeps plain text and EPUB reading. Limits are stated plainly: no image drawing, no merged export, scanned pages refused, encrypted and form PDFs refused, CJK and vertical fonts refused, and base-14 widths approximate.",
          "points": [
            "New pure kernel module os/kernel/pdfbook.nvl: state machine for open/load/step/close, page count/current, /Info /Title and /Info /Author decoding including UTF-16BE with file-name fallback, 8-book RAM session table, plain refusal messages and image-only text errors",
            "PDF syntax and text modules: pdfread.nvl reads classic xref, xref streams, ObjStm and /Prev objects, page trees, inherited resources, stream filters and /Contents arrays; pdftext.nvl extracts page text from content streams with font encodings, ToUnicode, Type0 Identity-H widths and spacing, bounded by 8 MiB files and streams and 256 KiB page text, 512 pages",
            "Read PDF UI: header title or file-name fallback, page list with Page N rows, current * mark, scrollbar and double purple focus ring, right text pane with Page N of M, optional author, wrapped page text and double purple focus ring at 100%, 125% and 150%; footer Page N of M and scale; [ and ] page steps, Tab list/text, Enter open selected page, arrows/PgUp/PgDn scroll, Home/End, Esc hide list then close; current page remembered per path for the session",
            "Ctrl+A selects the current PDF page text and Ctrl+C copies it through the shared clipboard; plain text and EPUB modes remain available and unchanged",
            "Tests: tests/cases/105_pdf covers 31 PDF fixtures and the pdfbook state machine (names, stepping, session restore, title/author metadata, UTF-16, refusal messages, scanned text error and unchanged bytes); host suite 97 passed, 0 failed",
            "QEMU proof at 100%, 125% and 150% on fresh installed 64 MiB disks with /pdfs/base14.pdf (4 pages), long.pdf, scanned.pdf, encrypted.pdf, form.pdf, bad.pdf, /books/valid.epub and /notes/read.txt: opened base14, showed Page 1 of 4, stepped ] to Page 2 of 4 and back, copied 104 bytes with Ctrl+A/C, closed with Esc and Enter reopened at Page 2 of 4, proving session restore and double purple focus rings at all three scales; plain text and EPUB were re-run at all three scales; encrypted and scanned refusals passed at 100%/125%/150%, form and bad-file refusals repeated at 150%, and the Clipboard panel showed the copied page text",
            "Build: .nvl code lines 61,796; kernel 5,804,032 bytes compressed 1,187,842 bytes; ISO 10,014,720 bytes SHA-256 1d2844b6652fe0040dc0ae2b2bb89b45dbb68424d5c39ab08d63ae30416cfbea; version 0.3.73",
            "Limits: no PDF image drawing (mixed pages add [images not shown]); no merged document export; scanned/image-only pages refused; encrypted PDFs, interactive form fields and bad files refused; vertical fonts and CJK CMaps refused; base-14 widths approximate; 8 MiB file/stream cap, 256 KiB page text cap, 512 pages; session memory is RAM-only"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.72",
          "title": "Compress makes real ZIPs",
          "summary": "Compress now compresses files with raw DEFLATE instead of storing every entry raw. New pure os/kernel/deflate.nvl uses LZ77 with a 32 KiB window and hash chains and fixed Huffman codes for the literal/length and distance trees, bounded by a 1 MiB input cap, 500,000 chain probes and a caller output cap. Compress writes method 8 entries when the result is smaller and method 0 otherwise, with correct CRC-32, sizes and offsets in local and central headers; files at or below 1 KiB and over 1 MiB, random data and exhausted attempts stay stored. The reader, extractor, entry list, (2) clash names, 8 MiB extraction cap, safe names, disk-full handling and keyboard paths are unchanged. Tests add 104_deflate and a host unzip -t check; QEMU at 100% and 150% compressed an 18,117-byte text folder to a 958-byte ZIP, extracted it and matched the files.",
          "points": [
            "New pure kernel module os/kernel/deflate.nvl: raw DEFLATE (RFC 1951) with LZ77 32 KiB window and hash chains (32,768 head entries and 32,768 previous-position ring, max chain 32), fixed Huffman literal/length and distance trees, one final fixed-Huffman block, canonical codes reversed into the low-bit-first writer; def_max_in = 1,048,576, def_max_probes = 500,000, caller output cap, def_status 0 ok / 1 cap / 2 input too large / 3 probe budget",
            "zip.nvl writes method 8 only when smaller: files over 1 KiB and up to 1 MiB load into the lazy work block with CRC-32 in the same pass, deflate into the second half with cap size - 1; tiny files, files over 1 MiB, random/already-compressed data and failed/budget attempts are stored method 0; local and central headers carry correct method, CRC-32, csize, usize and offsets, with separate zr_csize and zr_usize",
            "Kept as it was: reader/extractor, entry list, extraction with (2) clash names, 8 MiB extraction cap, safe names, disk-full handling and Compress keyboard paths",
            "Tests: new tests/cases/104_deflate checks 6,000-byte text -> 143 bytes (under one third) and identical extraction, 4,096-byte random stays stored, 1 KiB stays stored, 4,096-byte run -> 29 bytes, 32,768-byte window file -> 336 bytes, 65,536-byte two-half text -> 31,362 bytes, 1,048,577-byte over-limit stays stored, mixed folder round trip byte for byte with expected methods; host check rebuilds OS-made mixed ZIP and runs system unzip -t, unzip -q and byte-for-byte compares; host suite 96 passed, 0 failed",
            "Build: .nvl code lines 56,973; kernel 5,575,680 bytes compressed 1,125,763 bytes; ISO 9,951,232 bytes SHA-256 96a45985668cd35fea9acb661407973c32c6be673d426da56cdb9dc188563d6d; version 0.3.72",
            "QEMU proof at 100% and 150% on fresh installed 64 MiB disks with /p61/text (hello.txt 21, note.txt 6,000, story.txt 8,000, list.txt 4,096 = 18,117 bytes): Compress marked text, C, typed text, made /p61/text.zip 958 bytes (5 entries, 17,159 bytes saved); archive view showed hello 21 stored (method 0), note 143 -> 6,000, story 169 -> 8,000, list 105 -> 4,096 (method 8); Enter extracted 4 entries to /p61/text (2); Terminal ls showed sizes and cat showed hello deflate folder from original and extracted; host unzip -t passed with no errors and both host-unzipped and disk-extracted files matched byte for byte",
            "Limits: fixed Huffman only (no dynamic Huffman); greedy LZ77 without lazy matching; files at or below 1 KiB and over 1 MiB stored without trying deflate; output-cap or probe-budget exhaustion falls back to stored; 125% not re-proven and update path not re-run for 0.3.72"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.71",
          "title": "Read EPUB books in place",
          "summary": "Read now opens .epub books from Files or Read's own library and reads them in place without extracting to disk or writing the book file. os/kernel/epub.nvl follows META-INF/container.xml to the OPF, reads the first title and creator (Untitled and no author line when missing), manifest, spine order up to 128 items, resolves spine hrefs against the OPF folder, takes nav/NCX chapter titles when present and converts XHTML to plain text through an in-memory ZIP entry reader in zip.nvl over zipread.nvl and inflate.nvl. Read shows a chapter list on the left, text on the right with arrows and Page Up/Down scrolling, [ and ] previous/next chapter, Enter to open the chosen chapter, Esc to hide the list then close the book, Chapter N of M, the book title, optional author line and double purple focus rings at 100% and 150%. The open chapter is remembered per book for the session. Plain messages refuse files over 8 MiB, DRM, missing container/OPF, more than 128 spine items, unreadable spine items and chapters over 256 KiB. Plain text-file reading is unchanged.",
          "points": [
            "New kernel module os/kernel/epub.nvl: META-INF/container.xml -> OPF path, first dc:title and dc:creator (Untitled / no author line), manifest, spine order up to 128 items, hrefs resolved against the OPF folder, nav XHTML or NCX titles else Chapter N, session-only 8-book chapter memory",
            "XHTML to plain text: p/div/br/headings become line breaks, h1/h2 keep markdown double-size rules, li -> '- ', blockquote -> '> ', tags stripped, common and numeric entities decoded, mostly-image chapter says [This chapter is mostly images.], images not drawn",
            "zip.nvl zip_read_entry_mem: stored/deflate entries read into the lazy 16.8 MB work block in memory with size, CRC-32 and safe-name checks; no disk extraction or book writes",
            "Read EPUB mode: left chapter list up to 128 titles, right text scrolling with arrows and Page Up/Down, [ and ] previous/next chapter, Tab switches list/text, Enter opens chapter, Esc hides list then closes book, header book title, Chapter N of M line, optional author line, double purple focus rings at 100% and 150%, plain text-file reading unchanged",
            "Files Enter on .epub and Read library both open the book in Read; plain refusals for over 8 MiB, more than 128 spine items, over 256 KiB chapter text, missing container.xml or OPF, unreadable spine item and DRM (META-INF/encryption.xml present)",
            "Tests: new 103_epub builds real fixtures at test time (valid EPUB with mimetype/container/OPF/two XHTML chapters/nav, no-nav, DRM, missing OPF, 300 KiB chapter, entities/list/blockquote/headings/images, missing container, 129 spine items, unreadable spine item, no title/author, plain text; over-8-MiB EPUB created at run time) and checks title, author, spine order, chapter text, entity decoding, refusals, session memory and plain text path; host suite 95 passed, 0 failed",
            "Build: .nvl code lines 56,702; kernel 5,567,488 bytes compressed 1,123,073 bytes; ISO 9,949,184 bytes SHA-256 746c5589eda8636e1bdcd987322b48164f61afb1ce3b5cc4cef6f7c84d10c149; version 0.3.71",
            "QEMU proof at 100% and 150% on fresh installed 64 MiB disks: opened /books/valid.epub from Files, chapter list with double purple focus ring and Chapter 1 of 2 with title and author, ] to Chapter 2 of 2 with text focus ring and [ back, Tab/Down/Enter picked Second Step from the list, Esc twice then Enter reopened to Chapter 2 of 2 proving session position kept; opened /books/drm.epub from Files and saw DRM-protected EPUB not supported; host SHA-256 checks of all books on both disks matched originals",
            "Limits: images not drawn (plain mostly-images note); DRM detected by META-INF/encryption.xml only; nav/NCX parsing covers plain anchors/navPoints; session chapter memory holds 8 books and clears on reboot; 125% not re-proven and update path not re-run for 0.3.71"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.70",
          "title": "Read ZIP files and extract in Compress",
          "summary": "Compress can now open and unpack ZIP files. A pure kernel raw DEFLATE module (inflate.nvl) handles stored, fixed Huffman and dynamic Huffman blocks and back references with an 8 MiB per-entry cap; zipread.nvl finds the end of central directory, walks the central directory and reports name, size, compressed size, method, offset and CRC-32, supporting method 0 (stored) and method 8 (deflate), skipping directories and refusing password-protected, method 9+ and ZIP64 archives. Extraction checks CRC-32 and size, refuses unsafe names (.., leading slash, drive letter) so nothing is written outside the target folder, refuses entries over 8 MiB, lists skipped entries and reports disk full plainly. Compress opens ZIPs from Files or the browser, shows a scrollable entry list up to 256 entries, and Enter extracts into a folder named after the ZIP with (2) on a clash, keeping existing compress, E and X paths, the 64 KiB text limit and 24 MiB shared text-tab memory cap.",
          "points": [
            "Pure kernel module os/kernel/inflate.nvl: raw DEFLATE stored blocks, fixed Huffman, dynamic Huffman and back references; bad or truncated data refused with plain errors; never loops forever or reads past the buffer; fixed 8 MiB per-entry output cap",
            "Kernel module os/kernel/zipread.nvl: end of central directory, central directory walk, name/size/compressed size/method/offset/CRC-32 per entry; supports method 0 stored and method 8 deflate; skips directories; refuses password-protected, method 9+ and ZIP64 with plain messages",
            "Extraction in os/kernel/zip.nvl: CRC-32 and size checked on every entry, stored entries stream, deflate entries inflated and checked before writing, unsafe names (.., leading slash, drive letter) refused, nothing written outside target folder, entries over 8 MiB refused, skipped entries listed, disk full reported plainly; 64 KiB text limit and 24 MiB shared text-tab memory cap unchanged",
            "Compress: open a ZIP from Files or browser, scrollable entry list (name and size, up to 256 entries), Enter extracts into a folder named after the ZIP in the same folder with (2) on a clash; existing compress C/F2 and E/X extract paths stay; arrows and Page Up/Down in the list, Esc backs out or cancels, purple 2 px focus ring at 100% and 150%; version 0.3.70",
            "Tests: new 102_zip builds real fixtures at test time (stored ZIP, system zip deflate ZIP, folder inside, bad CRC, truncated, .. and / names, 2 MiB file, over-cap, encrypted, method 9, ZIP64) and checks entries, sizes, extracted bytes, refusals, disk full and OS round trip; 55_zip updated; host suite 94 passed, 0 failed",
            "QEMU proof at 100% and 150%: compressed /demo/proof to /demo/proof.zip, opened the ZIP, moved selection with arrows under the focus ring, Enter extracted to /demo/proof (2); extracted folder.zip with box/inner.txt and box/sub/deep.txt; showed refused bigover.zip (entry larger than 8 MiB) and unsafe.zip (unsafe name ../escape.txt); Terminal cat and host checks matched originals byte for byte with no escape.txt outside target",
            "Build: .nvl code lines 55,062; kernel 5,473,792 bytes compressed 1,097,263 bytes; ISO 9,922,560 bytes SHA-256 93f86453680ab274a01da9b022fc47ad3bd0bf8a599c9db45f6c531df969dc0c"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.69",
          "title": "Home window",
          "summary": "Adds the Home window (kind 21, os/kernel/home.nvl with pure rules in os/kernel/homerules.nvl): a big 24-hour clock and date, nvll version and up since time, Quick apps for Files, Editor, Terminal, Notes, Sites and Browser, Recent files from Editor, Notes and Files, Today open and done tasks plus the newest journal line, Disk used and free KiB with Sites N/16 when sites exist, and Speed boot ms and open windows. Keyboard only with Tab between cards, Left/Right inside, Enter and F5, clock updates on the minute, purple focus rings at 100%, 125% and 150%. Settings Display adds Open Home at boot saved as homeboot=1 or 0 (default off, keyboard H), so a fresh boot opens Home when on and Launcher when off.",
          "points": [
            "Window kind 21 os/kernel/home.nvl with pure rules os/kernel/homerules.nvl; task bar label Home; opens from the Start menu, Launcher Apps, palette command 32 Home and Win+H",
            "Header: scale-4 24-hour clock HH:MM, date Sat 19 Dec 2026, nvll 0.3.69 and up since HH:MM from boot time; clock updates on the minute",
            "Quick apps row Files, Editor, Terminal, Notes, Sites and Browser with Left/Right and Enter; Recent files last 5 files touched by Editor, Notes or Files, newest first, name and folder, folders and Trash skipped, Enter opens in Editor, card hidden when empty",
            "Today open tasks, done tasks and newest journal line with date (empty lines hidden); Disk used and free KiB plus Sites N/16 when sites exist; Speed boot ms and open windows refreshed on each draw",
            "Keyboard: Tab/Shift+Tab cards, Left/Right inside a card, Enter acts, F5 reloads, Page Up/Down scrolls at 150%, every card has a purple focus ring at 100%, 125% and 150%; empty cards collapse with no gap",
            "Settings Display Open Home at boot saved as homeboot=1 or 0 (default off, keyboard H); desktop boot opens Home (21) when on and Launcher (11) when off; window rules (max size, 12 slots, snap, session restore, dirty-close) unchanged",
            "Launcher lists 20 entries (14 built-in apps), About shows 14 built-in apps, palette has 33 commands, speed and Task Manager track 22 app kinds, app icons have 22 glyphs (nvll-home), version 0.3.69",
            "Tests: new 101_home for recent order and filtering, task counts, newest journal line, hidden empty disk/site lines, boot setting load and save and quick-app mapping; Launcher, About, palette, icon, Task Manager, speed and first-boot tests updated; host suite 93 passed, 0 failed",
            "QEMU proof at 100%, 125% and 150%: default Launcher, Win+H Home with clock and date, Editor from Quick apps, save /home-proof.txt, Recent files and Enter reopen, two Tasks with 1 open and 1 done counts, Open Home at boot on saves homeboot=1 and reboot opens Home, off saves homeboot=0 and reboot opens Launcher, purple focus rings on every card",
            "Build: .nvl code lines 54,256; kernel 5,395,456 bytes compressed 1,084,157 bytes; ISO 9,910,272 bytes SHA-256 83638621da7661b6ebfde5ca4f4e3c4c55159f0b7b61eb20ae94b3624432d64d"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.68",
          "title": "Sites app",
          "summary": "Adds Sites (window kind 20), a small built-in app that makes simple local websites under /sites. It stores /sites/<slug>/index.html and meta.txt, makes unique slugs with -2, -3 and so on, keeps up to 16 sites and 64 KiB per file, uses one plain nvll starter template, previews the saved page in Browser (kind 10), renames the title only, confirms delete, and asks Save, Discard or Cancel when a dirty site is closed or the system restarts or shuts down.",
          "points": [
            "Window kind 20 os/kernel/sites.nvl for the UI and pure os/kernel/sitesrules.nvl for slug, title, starter template, meta, confirm, limit and storage rules; task bar label Sites, palette command 31 Sites, Launcher Apps entry and Start menu entry; built-in app count updated so Launcher lists 19 entries (13 built-in apps) and About shows 13 built-in apps",
            "Storage /sites/<slug>/index.html and /sites/<slug>/meta.txt with title=, created=, updated=; slugs use lower case letters, digits and dashes from the title with unique -2, -3 suffixes; cap of 16 sites with site limit reached: max 16 sites",
            "Two panes: site list with title, updated date, index.html and folder slug; title field, wrapped plain text HTML editor with typing, backspace, arrows, Home/End, Enter and scrolling, Save (F6) and Preview (F5) opening the saved page in Browser kind 10",
            "Starter template is a plain page with the title as H1 and the paragraph Start writing here. in nvll colours with no purple; Delete confirms with Delete site <title>? Enter to delete, Esc to cancel; Rename changes the title in meta.txt only and keeps the folder",
            "Save writes the file and shows a notice; dirty title shows *; window close, Restart and Shut down while dirty ask Save, Discard or Cancel like Editor; 64 KiB file limit shows a plain too-big message; bad names and a full disk are refused plainly",
            "Keyboard: Tab moves between list, title field, text and buttons, Enter picks a site, F5 preview, F6 save, Esc backs out of a confirm; every control has a visible purple focus ring at 100% and 150%",
            "Tests: new 100_sites checks slug making and uniqueness, the 16-site cap, meta.txt save and load, rename keeping the folder, delete removing the folder and its file, the 64 KiB size limit and the refusal cases; Launcher About, palette, app icon, Task Manager, speed, wallpaper, markdown and first-boot expectations updated; host suite 92 passed, 0 failed",
            "QEMU proof at 100% and 150%: made a site, typed, saw the dirty * and Save/Discard/Cancel prompt, cancelled, saved, previewed the saved page in Browser, renamed keeping the folder, made same-title sites to see -2, deleted one with the confirm, hit the limit with a temporary cap of 2 showing site limit reached: max 2 sites, and rebooted an installed disk to prove the sites remained",
            "Build: .nvl code lines 53,205; ISO 9,889,792 bytes SHA-256 9dc8d9ec2ec43a3b4d3f9446376ef5c0da430c1023877cf9c6b2c9343b79d461"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.67",
          "title": "Files split panes and disk map",
          "summary": "Files gains split panes and a disk map. F9 opens a second pane with its own folder, tabs, selection, scroll and path header; Tab and Shift+Tab switch panes and F9 off keeps the first pane folder and tabs. F6 copies and Shift+F6 moves selected entries to the other pane folder, collisions get ' (2)' before the extension, and moving a folder into itself or its own child is refused. The Map button and palette command 30 open a two-level treemap sized by file bytes with arrow selection, purple 2 px outline, Enter to open, Escape to close, and a top-12 folder list fallback in a small window.",
          "points": [
            "Pure os/kernel/filepanes.nvl holds split and active-pane state, 24-key pane mapping (pane 1 uses uid + 12), numbered collision names with ' (2)' before the extension, path containment and refused folder moves",
            "F9 toggles a second Files pane beside the first; each pane has its own folder, tabs, selection, scroll and small path header; the active pane has the purple underline and gets the keyboard, Tab and Shift+Tab switch panes, F9 off returns to one pane keeping pane 0 folder and tabs",
            "F6 copies and Shift+F6 moves selected files, folders and multi-selection into the other pane folder through os/kernel/filetransfer.nvl; collisions get ' (2)' before the extension and a folder moved into itself or its own child shows move failed: folder into itself",
            "Both panes keep tabs, search, preview of the active pane selection, Trash, rename, delete, new folder and the missing-folder fallback notice; filetabs.nvl now holds 24 keys for two panes per Files window",
            "Map header button and palette command 30 Files map open a two-level disk-map treemap from diskmap.nvl and filemap.nvl sized by fs_tree_bytes; folders hold children, labels draw only when wide enough, empty folders show as small plain boxes, and the footer shows used and free bytes",
            "Arrows move the disk-map selection over siblings with a purple 2 px outline, Enter opens the folder or file in Files, Escape closes the map, and a window below 300x160 shows a plain list of the top 12 folders by size",
            "kbd.nvl maps F9 0x114, Shift+F6 0x118 and Shift+Tab 0x126; paletterules.nvl adds command 30 Files map and pr_cmd_max=31; nvlfs.nvl adds fs_tree_bytes",
            "Host suite 91 passed, 0 failed with new 98_files_split (split state, per-pane folder/tab memory, ' (2)' naming, refused move) and 99_disk_map (treemap totals match used bytes, list fallback shape); palette expectations in 83_palette, 88_wallpaper and 95_markdown updated",
            "QEMU proof at 100% and 150%: split on with pane 0 tabs /docs and /notes and pane 1 tabs /docs/sub and /notes, copy /docs/report.txt to /notes showing copied report (2).txt, move /docs/alpha.txt, refused move of sub/ into /docs/sub showing move failed: folder into itself, map selection moved to notes, Enter opened /notes, map reopened and closed with Escape, and F9 off kept /docs and its tabs; extra check copied two marked files with copied 2 items and used pane 1 preview and search",
            "Build: .nvl code lines 51,149; kernel 4,954,624 bytes compressed 1,006,130 bytes; ISO 9,832,448 bytes SHA-256 db9b285a579a7521e285e65a6c9edc90f452fcf881a3bdde40150e41cd4914c7"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.66",
          "title": "Files tabs, search and preview",
          "summary": "Files windows now have a tab bar, a search box and a preview pane. Each window holds up to 8 tabs with the folder name and a purple underline on the active tab; Ctrl+T opens a tab, Ctrl+W closes it, Ctrl+Tab and Ctrl+Shift+Tab switch, and each tab keeps its folder, selection and scroll. Search filters the active folder by name, case-insensitive substring, with a match count. F8, the Preview button or the palette toggle a preview pane that shows a file name, size, path and wrapped text or not text, a folder name, path and entry count, or select a file.",
          "points": [
            "Pure module os/kernel/filetabs.nvl holds per-uid tab state (up to 8 tabs, paths, selection, scroll, search query up to 40 bytes), filter and count helpers, folder labels, tab geometry and preview width/mode/limit rules",
            "Files tab bar shows the folder name on each tab and a purple underline on the active tab; Ctrl+T opens a new tab at the current folder, Ctrl+W closes the active tab and the last tab resets to /, Ctrl+Tab/Ctrl+Shift+Tab and tab clicks switch; each tab keeps folder, selection, scroll and search query; the window title shows the active tab folder",
            "Search box under the tab bar filters entries by name, case-insensitive substring, with a match count; Esc or Clear empties it and typing does not trigger type-ahead; the parent .. row is hidden while a search is active and display rows map through files_view_idx",
            "Preview pane on the right toggles with F8, the Preview header button or palette command 29 Files preview; it is about a third of the window wide and full height, full width below 480 px; a selected text file shows name, size, full path and the first 4 KiB (4096 bytes) wrapped, other files show not text, a selected folder shows name, path and entry count, and nothing selected shows select a file",
            "Trash, rename, delete, new folder, multi-select, copy/cut/paste and error messages keep working with tabs, search and preview; rename or delete updates tab paths and a tab pointing at a missing folder falls back to / with the plain notice folder no longer exists - back at /",
            "fs_dir_count added in os/kernel/nvlfs.nvl without changing fs_list_*; kbd.nvl adds F8 (0x113); paletterules.nvl adds command 29 Files preview (pr_act_preview_files=12, pr_cmd_max=30); ui.nvl uses the active tab folder in the Files title and task bar label",
            "Host suite 89 passed, 0 failed, keeping all 88 older tests and adding 97_files_tabs for tab create/close/switch state, per-tab folder memory, search filter and count, preview data for text, folder, binary and none, tab geometry and preview widths and limits; palette expected counts updated in 83_palette, 88_wallpaper and 95_markdown",
            "Build: .nvl code lines 49,810; kernel 4,819,968 bytes compressed 979,527 bytes; ISO 9,805,824 bytes SHA-256 6519b595d0a8a6b5cf7e66f07d1581edfe7fd2088e17bea5891f0d630a6d79d8",
            "QEMU proof at 100% and 150% on fresh installed 64 MiB disks with fixtures under /docs and /notes: two Files tabs at docs and notes, Ctrl+Tab switch, search rep (1 match), preview report.txt text (61 B) and folder sub (1 entry), maximized wide pane, Ctrl+W closed the docs tab and the last tab reset to / with a notice; separate disk renamed notes to plans and switching to the old tab showed folder no longer exists - back at /; evidence docs/evidence/p55-*"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.65",
          "title": "Launcher on first boot",
          "summary": "A fresh boot now opens nvll Launcher as the only window, with no Files or About window opened by itself. The Apps tab lists every built-in app except Launcher itself, including nvll Wallpaper, plus all six extensions; the footer counts 12 built-in apps plus installed extensions. Boot tone, lock screen with a password and wall desktops are unchanged.",
          "points": [
            "Fresh boot plan lives in pure os/kernel/launcherrules.nvl helpers lr_boot_count and lr_boot_kind; desktop_init opens only Launcher (kind 11) on a clean boot",
            "Launcher Apps list now has 18 entries: 12 built-in apps (window kinds 1-10, 18 and 19, including Task Manager and nvll Wallpaper) plus the six extensions; Wallpaper sits at index 16 and About at 17, and lr_kind_name covers Launcher (11) and Wallpaper (19)",
            "launcherui uses lr_builtin_app_count() = 12 for the footer, so the footer shows 12 plus installed extensions and installed extensions still appear in the list",
            "Default apps Browser, Notes, Files, Terminal, Compress, Editor, Player and Read are built in and open from Apps; extensions Tasks, Journal, Today, Search, Board and Tables install from Apps, appear after install and remove cleanly",
            "New host test 96_firstboot checks the fresh-boot plan is one Launcher window, the list matches built-in apps plus extensions from /extensions.txt, and Wallpaper is listed; test 79_launcher updated; host suite 88 passed, 0 failed",
            "Build: .nvl code lines 48,797; kernel 4,753,920 bytes compressed 961,039 bytes; ISO 9,787,392 bytes SHA-256 8549358f41a1c3d90ea66a939972566419e34085302e94190ec16ead611efd7b",
            "QEMU proof at 100% and 150% on fresh installed disks: Launcher only on boot, Files opened from Apps, Tasks installed and shown (installed in the list, 13 apps installed, toast), and Tasks removed cleanly at 100% with /extensions.txt empty; evidence docs/evidence/p54-*"
          ]
        },
        {
          "date": "2026-12-19",
          "version": "0.3.64",
          "title": "Reboot-safe update apply",
          "summary": "Makes update apply work after a restart between download and apply. When the in-memory verified marker is gone, apply reads the release manifest again over HTTPS, finds /nvll-<version>.iso and rechecks the file size and SHA-256 before writing. It still refuses a missing file, bad size, bad hash or an image that is not newer, with a plain line and no disk change.",
          "points": [
            "update apply after a restart: when the RAM verified marker is gone, it reads the manifest again, derives /nvll-<version>.iso, and requires the manifest size, manifest SHA-256 and a newer version before calling the installer; no network or unknown clock refuses plainly",
            "Same-session apply keeps the download result in RAM; both paths print the SHA-256 check before the disk write, and update apply text says it works now or after a restart and rechecks size and SHA-256",
            "Pure rules in os/kernel/updsafe.nvl: ups_apply_needs_manifest, ups_apply_verified and ups_iso_name; update.nvl uses them for post-reboot apply and the downloaded image name",
            "Host suite 87 passed, 0 failed, including updated 66_updsafe for the post-reboot manifest read, size, hash, newer-version and /nvll-<version>.iso rules",
            "Build: .nvl code lines 48,776; kernel 4,753,408 bytes compressed 960,925 bytes; ISO 9,787,392 bytes SHA-256 569c91b3881222e29fe061903e083eef9f2270076a26aec5a82ae1273225afa1",
            "QEMU update proof on installed disks: 0.3.43 to 0.3.64 and 0.3.62 to 0.3.64 with e1000; notes, Editor files, desktops, 125% scale, lock password, grid wallpaper, Trash item, text tabs, settings, Find, Markdown preview and sound checked; evidence docs/evidence/p52-*"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.63",
          "title": "Markdown preview in Editor and Notes",
          "summary": "Adds a read-only Markdown preview to Editor and Notes for files ending in .md or .markdown. Ctrl+Shift+P or the command palette Preview Markdown or a plain Preview/Edit button toggles it; the preview shows current text including unsaved edits, draws headings in larger text, lists, task boxes, muted code and quotes, rules, links as label plus URL and images as alt text plus path, scrolls with wheel/Page Up/Page Down/Home/End, and returns to editing with cursor and selection unchanged. Inline markers are dropped and there is no HTML or image drawing.",
          "points": [
            "New pure os/kernel/markdown.nvl: file name test for .md and .markdown, line rules for blank, headings H1 to H6, bullets, numbered lists, task boxes, fenced code, blockquotes and horizontal rules, inline links and images as label plus URL or path, emphasis and code markers dropped, escapes kept, and word wrap including hard breaks and long lines",
            "Editor and Notes: Ctrl+Shift+P toggles preview, command palette command 28 Preview Markdown runs the same toggle, and a plain Preview/Edit button sits in the Editor tab bar and Notes header; F4 stays New file in Editor",
            "Preview is read-only and shows current text including unsaved edits with the * dirty mark; toggling back returns to editing with cursor and selection unchanged; dirty state, undo history, tabs and Find bar keep working; each tab remembers its own preview on or off and new tabs start in edit mode; Save As to a non-markdown name clears preview",
            "Renderer draws with existing uiw widgets and monochrome palette: H1 and H2 double size, H3 to H6 normal size, bullet, numbered and task prefixes as plain text, code and quotes muted with a left bar, horizontal rules, links label plus URL, images alt plus path; inline bold, italic and code markers are dropped and no HTML is interpreted and no image is drawn",
            "Preview scrolls with mouse wheel, Page Up/Down and Home/End, blocks editing keys while active, and allows Ctrl+C, Find, save, tabs and toggle",
            "Host suite 87 passed, 0 failed, including new 95_markdown for headings, lists, code fences, quotes, links, escapes, empty text and long line wrap",
            "QEMU proof at 100% and 150% on Editor and Notes: /doc.md and doc.md created, preview drawn, scrolled with Page Down and Home/End, toggled back, saved; Notes unsaved edit shown in preview; palette, header button, Find bar, wheel and per-tab edit mode checked",
            "ISO 9,785,344 bytes, SHA-256 645a3726123c03d0473cd5e3230d062a82ee23f66114a7cb53fca528263a81de"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.62",
          "title": "Find words in Editor and Notes",
          "summary": "Adds a plain Find bar to Editor and Notes. Ctrl+F opens one text box with a result line and Next/Close buttons; typing searches the active tab case-insensitively and selects the current match, Enter/F3 wraps forward, Shift+Enter/Shift+F3 wraps backward, and Esc closes back to the text. Find is read-only and each tab remembers its own words and match.",
          "points": [
            "New pure os/kernel/textfind.nvl: case-insensitive plain-letter matching, non-overlapping match count and positions with bounds checked before compare so a match on the last byte is safe, wrap next/previous rules, result text Type to find / No matches / N of M, shared bar geometry and hit test, and per-tab storage slots 0..95 Editor and 96..191 Notes",
            "Editor and Notes share fin_draw and the same Find code: Ctrl+F opens the bar at the bottom above the footer, typing searches the active tab, the current match uses the existing purple selection and scrolls into view, Enter/F3/Next moves next with wrap and Shift+Enter/Shift+F3 moves previous; Esc or Close returns focus to the text at the current match and Ctrl+F focuses the bar with last words and never opens a second bar",
            "Each tab remembers its own search words and current match; the bar only acts on the active tab; works with unsaved edits, tabs and the 64 KiB limit; empty query shows Type to find and no selection change; a no-match search changes no selection; a query change resets to the first match",
            "Find is read-only: it does not change the dirty flag, undo history or saved bytes; Ctrl+T/W/Tab, Ctrl+S, Ctrl+Z/Y, Ctrl+C/V/X, clipboard, sounds and notices keep working; F3 is Find Next and F4 stays New file, while Editor Save As moved from F3 to Ctrl+Shift+S (Ctrl+S and F2 save are unchanged)",
            "Host suite 86 passed, 0 failed, including new 94_find for case-insensitive positions at byte 0 and the last byte, overlapping not counted, wrap with 1/many/no matches, no-match selection unchanged, read-only dirty/undo/bytes, 64 KiB last-byte selection and per-tab words/index",
            "QEMU proof at 100% and 150% on Editor and Notes: Ctrl+F, type words, see 1 of 4 and 1 of 3, see wrap forward and backward with Enter and Shift+Enter, Esc closes and keeps the purple selection, Ctrl+F again keeps words and does not add a second bar, Next/Close clicks work, F2 save works and Ctrl+Shift+S opens Save As; disk extracts match before/after bytes",
            "ISO 9,773,056 bytes, SHA-256 aa568f3e45aaf43794642f3aad270b699159ac7c71ba4401097c9fc88bbdfb85"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.61",
          "title": "Ask about every unsaved tab when closing a window",
          "summary": "Closing an Editor or Notes window now stops when any tab has unsaved changes and asks Save, Discard or Cancel for each dirty tab in a fixed order. The single-tab close path keeps its behaviour.",
          "points": [
            "Pure rules in os/kernel/texttabs.nvl add tt_wclose_next and tt_wclose_done: the active dirty tab is asked first, then the remaining dirty tabs in tab order, skipping tabs already answered",
            "Window close from the X button, Alt+F4, the command palette close, End task and Restart or Shut down stops the whole close when an Editor or Notes window has dirty tabs; while a window-close prompt is open another window-close request is ignored",
            "Each prompt says Save changes to <name> before closing? with Enter/S = Save, D = Discard, Esc = Cancel; Save writes that tab and moves on, Discard leaves it and moves on, Cancel stops the whole close and leaves the window open with remaining tabs unchanged; after the last Save or Discard the window closes",
            "The existing tab close button and Ctrl+W single-tab Save/Discard/Cancel, sounds and notices were not changed",
            "Host suite 85 passed, 0 failed, including new 93_closetabs for one dirty tab Cancel/Discard/Save, three dirty tabs in fixed order with only the saved file changed on disk, Cancel in the middle, clean window close, and Notes cases",
            "QEMU fresh-disk proof at 100% and 150%: two Editor tabs a.txt and b.txt dirty, window X prompt showed b.txt first, another window close was ignored, Esc cancelled and kept both tabs, then S saved b.txt and D discarded a.txt; disk b.txt betaY, a.txt alpha; Alt+F4 Notes prompt, cancel and save/discard; Restart prompt, cancel and reboot",
            "ISO 9,764,864 bytes, SHA-256 18620abaff5d82c5e1cf7d5ea1f2dc22ea69a3e4f02f33681758f4549d85bfab"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.60",
          "title": "Speed numbers for boot, window opens and memory",
          "summary": "Adds self-measured speed numbers: boot time from early kernel start to the first desktop frame, window open time per normal app with the slowest recent value, and used and free heap in KiB from the real allocator. Settings About, Task Manager Performance and a plain /speed.txt file show them.",
          "points": [
            "New pure os/kernel/speedrules.nvl: PIT ticks to whole milliseconds rounded nearest (1193182 ticks/s), spd_elapsed_ms, app kinds 1..19 with names, boot state, last open ms per app, recent ring of 8 opens for slowest recent, /speed.txt builder and parser with not available for unmeasured values",
            "New os/kernel/speed.nvl: boot timing from timer_init in kernel_main to after the first desktop ui_draw with task bar; speed_poll keeps PIT wraps counted through init; new windows timed from ui_open to draw_window after app_draw by stable window uid; boot welcome and restored windows not counted; no timer interrupt change",
            "Settings About adds Last boot: N ms, Used memory: N KiB of N KiB and Free memory: N KiB; UEFI line moved down, version 0.3.60; unmeasured lines say not available",
            "Task Manager Performance adds a small Speed block above the curves: last boot ms, slowest recent window open ms with app name, used, free and total heap KiB; the four curves stay; F5 refresh also rewrites /speed.txt and shows refreshed",
            "Writes /speed.txt in root: boot_ms=, mem_total_kib=, mem_used_kib=, mem_free_kib=, slowest_open_ms=, slowest_app=; plain not available before a value is measured; Files can open it",
            "Memory is real allocator heap numbers: total heap_size KiB, used ceil(heap_used KiB), free floor((heap_size-heap_used) KiB) so used+free=total exactly; kernel loaded size was left out",
            "Unchanged: sound, Browser tabs, Trash, Wallpaper, Lock screen, Editor and Notes text tabs and the update path",
            "Host suite 84 passed, 0 failed, including new 92_speed for ms conversion, app names, slowest and ring tracking, /speed.txt build and parse round trip, unmeasured and bad values; QEMU fresh-disk proof at 100% and 150%: boot ms, Settings About lines, Task Manager Performance Speed block, opened apps showed slowest update; after Restart, Files opened /speed.txt in Read with the new boot time",
            "Measured in QEMU: 100% first boot 155 ms, Browser 54, Task Manager 51, Settings 63, Launcher 99 ms; second boot 187 ms, Terminal 54, Files 63, Read 78 ms. 150% first boot 161 ms, Browser 51, Task Manager 55, Settings 58, Launcher 71, Editor 72 ms; second boot 229 ms, Terminal 96, Files 67, Read 72 ms; heap used 7049 KiB of 65536 KiB, free 58487 KiB",
            "ISO 9,760,768 bytes, SHA-256 2c32dd03a41bc4737bcd42797a2443680dcb86b0c508c126bdd73e7f3eeee3c7"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.59",
          "title": "Sound blips for boot, clicks and alerts",
          "summary": "Adds short, quiet PC speaker sound blips for a few real desktop events, with a Sound blips toggle in Settings saved in /settings.txt. A boot tone plays when the desktop is ready; a soft click plays on buttons and menu items; notices use a two-note alert and errors use a lower tone. Sound is off by default only when the user turns it off, and a missing speaker or Off setting carries on with no error.",
          "points": [
            "New pure os/kernel/soundrules.nvl: sound kinds boot=0, click=1, alert=2, error=3; notes boot 523 Hz 70 ms, click 880 Hz 40 ms, alert 659 Hz 55 ms + 880 Hz 70 ms (125 ms), error 196 Hz 110 ms; sequence cap 4 notes and 400 ms; frequency limits 20..4000 Hz and length limits 40..120 ms; snd_on default 1 and counters for requests, played, skips and bad input",
            "New os/kernel/sound.nvl talks to the PC speaker through the PIT ports 0x43, 0x42 and 0x61 with @asm direct port reads and writes: PIT channel 2 divisor math, low/high bytes on 0x42, mode byte 0xB6 on 0x43, speaker gate bits 0/1 on 0x61; tone ends by itself from sound_tick in the desktop loop with no blocking wait and no interrupt handler change, and the speaker is always turned off after a sequence or error",
            "Events: boot tone after desktop ready; click on start and context menus, task bar buttons, window buttons, Files and Settings controls and Editor or Notes tab close boxes; two-note alert for notice toasts; lower error tone for a wrong lock screen password, error messages and refused or no-room actions; no tones on mouse move, window drag, scrolling, typing keys or the task bar clock",
            "Settings adds a Sound section as section 6 with a Sound blips On/Off toggle default On, saved as sound=1 or sound=0 in /settings.txt; old settings default On and invalid values are ignored; when Off no tones play and any tone already playing stops",
            "If the speaker is absent (0x61 reads 0xFF) or sound is off, the OS carries on with no error to the user; COM1 lines spk ready, spk on <freq>, spk off, spk skip <kind> and spk unavailable record speaker activity",
            "Browser tabs, Trash, Wallpaper, Lock screen behaviour, Editor and Notes tabs and the update path were not changed; toasts gained only an alert/error tone choice and lock screen only an error tone hook",
            "Host suite 83 passed, 0 failed, including new 91_sound for sequence length math, on/off saved and loaded, no sound when off, limits and skip counters; QEMU fresh-disk proof at 100% and 150% with real QEMU pcspk WAV audio capture (peak 24831, boot about 521 Hz, click and alert tones captured): serial log shows boot 523 Hz, click 880 Hz, alert 659 Hz + 880 Hz, then spk skip 2 and spk skip 1 after Sound blips Off, no spk on after Off, and spk skip 0 on the next boot; screenshots and /settings.txt extracts (sound=0 at scale=100 and scale=150)",
            "ISO 9,754,624 bytes, SHA-256 378b03661d22fce3a1025513f22e8267806f08698a914ef56379189644a840f6"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.58",
          "title": "Tabs in Editor and Notes",
          "summary": "Editor and Notes windows now hold several open files in tabs at the top of the window. Each tab shows its file name, a * when it has unsaved changes and a thin purple mark when active, and each keeps its own path, text buffer, cursor, selection, scroll, undo/redo history and unsaved flag. Click a tab or its small x, or use Ctrl+T for a new tab, Ctrl+W to close, Ctrl+Tab and Shift+Ctrl+Tab to cycle, and Ctrl+S to save the current tab. Closing a tab with unsaved changes asks Save, Discard or Cancel; closing the last tab closes the window. In Files, Enter opens a file in a new tab of the existing Editor window when there is room and switches to it if already open. A window holds at most 8 tabs and all Editor and Notes tabs share a 24 MiB text memory cap, with the 64 KiB per-file cap kept.",
          "points": [
            "New pure os/kernel/texttabs.nvl: tt_max_tabs=8, tt_text_size=65536, tt_pool_size=655360, tt_block_size=720896, tt_mem_cap=25165824; tt_limit_reason (0 ok, 1 tab limit, 2 memory), tt_limit_ok, tt_next_tab, tt_prev_tab, tt_close_pick, tt_tab_w, tt_tab_hit, tt_find_open, tt_tab_label and tt_confirm_action",
            "Each tab owns one 720896-byte heap block (64 KiB text + 640 KiB undo pool); a shared free list and live counter keep all Editor and Notes tabs inside the 24 MiB cap, with up to 8 tabs per window",
            "Editbuf and notesbuf contexts extended to 96 slots keyed by window uid * 8 + local tab slot, so each tab keeps path/name, text, cursor, selection, scroll, undo/redo history and unsaved flag without copying history when switching or closing",
            "Editor and Notes windows draw a 34 px tab bar at the top with file name, * for unsaved changes, small x close box and active tab highlight as a thin purple mark only; window title and task bar label show the active tab name",
            "Mouse click tab to switch and click x to close; keys Ctrl+T new tab (untitled Editor buffer or new note), Ctrl+W close current tab, Ctrl+Tab and Shift+Ctrl+Tab next/previous, Ctrl+S save current tab, Ctrl+N keeps its old meaning",
            "Unsaved tab close shows a plain modal in the window: Enter/S = Save then close, D = Discard and close, Esc = Cancel and keep the tab; closing the last tab closes the window and still asks when unsaved",
            "Files Enter opens a file in a new tab of the existing Editor window when there is room and shows a plain notice at the tab or memory limit; opening a file already in a tab switches to that tab",
            "Notes list Enter/click opens a note in a tab, arrows select only, and Notes Ctrl+N/F5/delete/save behaviour and notices stay intact; Browser tabs, Trash, Wallpaper, Lock screen and the update path were not changed",
            "Host suite 82 passed, 0 failed, including new 90_texttabs for Editor and Notes add/switch/close, unsaved confirm paths, per-tab undo and cursor/selection, same-file switch, tab and memory limits, labels and last-tab close; QEMU fresh-disk proof at 100% and 150%: opened two Editor files in tabs, edited one, switched and checked text and * stay, closed with confirm Save, reopened after Restart; same for Notes tabs",
            "ISO 9,750,528 bytes, SHA-256 8d013fee5f1fd5e70dff36ab2561a1e0736a8694e29ef0d72f492e2b1aec4db9"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.57",
          "title": "On-disk Trash for deleted files",
          "summary": "Adds an on-disk Trash for Files. Delete (Del or the Delete button) moves files and folders to /trash after the confirm instead of erasing them; the whole marked set moves together. Each trash item keeps its name, size, original full path and a copy of the file or folder tree under /trash/t<N>/. A Trash button opens the Trash view with name, size and original path, Enter or R restores to the original path (folders with contents), a name clash refuses with a plain error and leaves the item in Trash, Del asks Delete permanently?, Empty Trash clears everything with one confirm and an empty view shows Trash is empty. Normal browsing hides /trash. If a move fails (disk full or too many entries) the original stays and a plain error is shown.",
          "points": [
            "On-disk Trash layout: each deleted item is copied to /trash/t<N>/data with /trash/t<N>/meta.txt recording nvll-trash 1, path=, name=, kind= and size=; the source is removed only after the wrapper and metadata are written, so a failure removes the partial wrapper and leaves the original intact",
            "Files Delete (Del key, Delete button and confirm dialog Move N item(s) to Trash?) moves the selected item or the whole marked set; folders move with their contents; root browsing filters the trash folder entry out of the normal listing",
            "Files toolbar adds Delete and Trash in normal browsing; the Trash view has Files, Restore, Delete and Empty Trash and rows with name, size and the original path line; the list supports scrolling and shows Trash is empty when empty",
            "Restore: Enter, R or Restore returns the selected item to its original full path, including nested folders and folder contents; a clash shows restore failed: already exists: <path> and leaves the item in Trash; rename, copy, cut, paste and open in Editor are refused from Trash",
            "Permanent delete: Del inside Trash asks Delete permanently? <name> with a confirm; Empty Trash asks once for all items; plain errors for disk full, too many entries (256 inode limit), file too large and disk write failed leave originals safe",
            "Pure storage module os/kernel/trash.nvl with host test 89_trash covering move to Trash (file and folder), nested original path, restore with content, clash refusal, permanent delete, empty Trash, disk-full and inode-limit failures keeping the original, and empty Trash message",
            "Host suite 81 passed including new 89_trash; QEMU fresh-disk proof at 100% and 150%: created /project/info.txt and /notes.txt, deleted both to Trash, confirmed gone from Files, Restart and items still in Trash, restored /project and read project data, deleted it again, Delete permanently? on notes.txt and Empty Trash to Trash is empty; ISO 9,734,144 bytes, SHA-256 2cd764d62092f6dc7968bd9e5f5df11dcf2057ecc548169493e60f35a804e246"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.56",
          "title": "Monochrome wallpaper maker",
          "summary": "Adds nvll Wallpaper (window kind 19): built-in Default dots, Solid near-black, Grid, Diagonals, Rings and Stars wallpapers plus a 320x240 mouse maker with pen, eraser, three sizes, six near-black-to-mid-grey swatches, no colours or purple, dots/grid/stripes/rings generators, Clear with confirm, Undo and Apply. The choice saves in /settings.txt as wallpaper= and a custom drawing saves as a 320x240 BMP in /wallpaper/wallpaper.bmp; both stay after Restart. The desktop redraws from a packed-pixel cache at 100%, 125% and 150% with icons and windows readable on top. Missing or bad wallpaper files fall back to Default with a plain line.",
          "points": [
            "New core app nvll Wallpaper (window kind 19), a single window like Settings, opened from Settings, Display, Wallpaper; the Start menu; the desktop right-click menu; and Win+K Wallpaper",
            "Built-in monochrome wallpapers drawn in code behind desktop icons and windows: Default (near-black dots), Solid near-black, fine Grid, Diagonals, soft Rings and sparse Stars",
            "Maker: 320x240 mouse pen and eraser canvas, S/M/L sizes, 6 grey swatches from near-black to mid grey (no colours, no purple in the wallpaper), Dots/Grid/Stripes/Rings generators, Undo (6 steps, Ctrl+Z), Clear with a confirm, and preview/Apply",
            "Saving: custom drawings save as a standard 320x240 BMP in /wallpaper/wallpaper.bmp and the mode saves as wallpaper= in /settings.txt (default omitted; old files load as Default; invalid values fall back to Default); a missing or bad file falls back to Default with a plain line",
            "Plain save errors: disk write failed, file is too large, and could not save settings: disk write failed; the desktop keeps the last good wallpaper",
            "Packed-pixel desktop cache rebuilt only when the wallpaper changes, so the desktop redraws at 100%, 125% and 150% without per-frame scaling or flicker on window move; icons, windows and menus stay readable on top",
            "Pure rules and BMP wrappers in os/kernel/wallpaperrules.nvl; cache, disk, undo and window in wallpaperui.nvl; packed blit in fb.nvl; settings and dispatch in settings.nvl, ui.nvl and desktop.nvl; icon, palette, task manager and session lists updated",
            "Host suite 80 passed including new 88_wallpaper (modes, greys, drawing, generators, BMP round trip and errors, settings round trip, invalid fallback); QEMU fresh-disk proof: open from Settings, built-in Grid, drawn and applied custom, saved file on top, Restart restored the same custom wallpaper at 100%, with 125% and 150% checks and missing-file fallback; ISO 9,707,520 bytes, SHA-256 682e4dfcde702f7a7e8ded1526ad7c115db61f1d0e95f25ee9267015b3de2ba3"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.55",
          "title": "125% display scaling",
          "summary": "Adds 125% as a third display scale beside 100% and 150%. Settings, Display offers 100%, 125% and 150% and saves scale=125 in /settings.txt; old scale=100 and scale=150 disks load and invalid values fall back to 100. The 125% mapping uses integer fixed-point math and the existing 8x16 bitmap font with whole-pixel nearest-neighbour cells, keeping text, borders, icons and hit boxes sharp with no blurry fractional fonts. The pointer and every hit test share the same scaled coordinates, and the desktop, task bar, start menu, built-in apps, extensions, notices, command palette and lock screen were checked at 125% along with 100% and 150%.",
          "points": [
            "New pure os/kernel/scalemath.nvl: sc_valid accepts 100/125/150, sc_map(v,pct)=floor(v*pct/100), sc_unmap(p,125)=(p*4+3)/5 maps a physical pixel back to the same logical cell, and sc_logical(1024,125) rounds up to an 820x615 logical screen (820x579 above the task bar); 100% and 150% keep their exact old mapping",
            "Glyphs use the existing 8x16 bitmap font as sharp whole-pixel nearest-neighbour cells through sc_map: one glyph cell is 10x20 physical pixels at 125% (12x24 at 150%), with 1 or 2 px cell columns and no fractional font or blur",
            "Clicks, drag, wheel, resize handles, scroll bar tracks, task bar, start menu, palette, notices, lock screen, context menus and snap edge bands all use the same logical coordinates via ui_mx/ui_my and fb_blit_rgb's inverse mapping; no dead zones or offset clicks",
            "Settings, Display shows 100%, 125% and 150% buttons; 125% is selectable by mouse or Left/Right and Enter, saved as scale=125; ui_set_scale keeps saved 100% rectangles when switching between 125% and 150%; old scale=100 and scale=150 load and invalid values fall back to 100; shell scale accepts 100, 125 or 150",
            "Layout checked at 125% across desktop icons, task bar buttons/pager/tray clock, start menu with all six extensions, windows, Files, Editor, Terminal, Settings, Notes, Compress, Read, Player, Browser tabs, Launcher Home and Apps, Task Manager, Tasks, Journal, Today, Search, Board, Tables, notices, command palette and lock screen; 100% and 150% re-checked",
            "Tables long text stays readable with the footer cell view and Shift+Left/Right horizontal scroll; at 125% the Launcher button is icon-only and the task bar uses its compact two-letter window labels when buttons are narrow, matching the existing 150% behavior",
            "QEMU proof from a fresh 64 MiB disk installed from the final ISO: scale changed to 125% by clicking the Settings button, desktop redrew, Files, Editor, Browser, Launcher and Task Manager opened, Task Manager Performance tab clicked, About dragged with the mouse, Editor saved /scale125.txt through F2 Save As, and a Restart rebooted with Settings still on 125%; disk extraction read scale=125 in /settings.txt and 'scale 125 saved ok' in /scale125.txt",
            "Host suite 79 passed including new 87_scale (125% math, invalid fallback, scale=125 settings round trip); ISO 9,693,184 bytes, SHA-256 75a19338f670d338810248a71033aa31b0a09e44c75f34086457990e47594fa4"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.54",
          "title": "Lock screen",
          "summary": "Adds a full-screen lock screen with a large local clock, date, time zone and DST, user name nvll and a masked password box. Lock with Win+L, the Start menu Lock row or the command palette Lock command. While locked the desktop, windows, task bar, menus and notices are hidden and inactive; a wrong password shows a plain line and clears the box, and the correct password unlocks to the same windows and desktops. Settings, Lock screen sets, changes or removes a password using only a random salt and a salted SHA-256 hash in /lock.txt, with no plain password stored. With no password set, Enter alone unlocks. A reboot with a password set lands on the lock screen, session restore works after unlock, and an optional Lock after 5 minutes idle setting is saved in /settings.txt.",
          "points": [
            "Full-screen lock screen: near-black dot-pattern background, large local clock from the same time zone/DST source as the task bar, date and current UTC offset, user name nvll, and a password box with Press Enter to unlock; purple only for the focus bar and cursor",
            "Password characters are masked as asterisks; a wrong password shows Wrong password and clears the box; with no password set it shows No password set and Enter alone unlocks; unlocking returns the same windows and desktops",
            "Lock with Win+L, the Start menu Lock row, or the Lock command in the command palette; while locked, all windows, task bar, start menu, palette, desktop clicks and notices are hidden and inactive and shut down is not reachable",
            "Settings, Lock screen sets a password (typed twice, 4 to 31 characters), changes it (needs old), or removes it (needs current); no plain password is stored, only a random salt and salted SHA-256 hash in /lock.txt using the existing SHA-256 code",
            "A boot with a password set starts on the lock screen; session restore still restores windows after unlock; optional Lock after 5 minutes idle (default off) is saved as lock_idle=1 in /settings.txt only when on",
            "Pure hash, file text and lock/input state in os/kernel/lockrules.nvl; /lock.txt storage in lockio.nvl; Settings page, lock draw and input routing in desktop.nvl and ui.nvl; Win+L in kbd.nvl; Lock command in paletterules.nvl; toast blocking while locked in toastrules.nvl",
            "Host suite 78 passed including new 86_lock (hash verify, wrong password, set/change/remove, no-password unlock, lock state blocking input, settings persistence); QEMU proof at 100% and 150%: Win+L, wrong password refused, right password unlocks same windows, set password, reboot lands on lock screen, remove password and Win+L with Enter alone; ISO 9,693,184 bytes, SHA-256 832a7d67d49e84599121011cca63307fa7ce329127736e692edf56a52388b248"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.53",
          "title": "Notices (toasts)",
          "summary": "Adds notices: small monochrome toasts in the bottom-right corner above the task bar. Up to 3 stack, each hides after about 4 seconds and a click dismisses it at once without moving focus. Each toast has an app icon, a short title and one plain line of text, with purple only as a thin accent bar. Real events fire toasts for update check found, update download and apply done or failed, Editor, Notes and Journal save, Settings saved, Launcher extension install or remove, and Task Manager ending a task (Closed <app>). A default-on Show notices toggle in Settings is saved in /settings.txt.",
          "points": [
            "Small toast panel bottom-right above the task bar in the monochrome palette; purple only as a thin accent bar; app icon where it fits, short title and one plain text line",
            "Up to 3 toasts stack, newest at the bottom; auto-hide after about 4 seconds; click dismisses at once; toasts show on the current desktop and never move focus; inside the screen at 100% and 150%",
            "Real events only: Update found: 0.3.xx, update download done or failed with a plain error line, update apply succeeded (Update installed / Restart to use it) or failed, Saved: <name> for Editor, Notes and Journal, Settings saved, Launcher extension installed or removed, and Closed <app> from Task Manager",
            "Settings adds Show notices (default on), saved in /settings.txt as notices=0 when off; when off no toasts appear and existing ones clear",
            "Pure queue, expiry, click hit test, 100%/150% layout and event helpers in os/kernel/toastrules.nvl; draw in ui.nvl; click, repaint, Settings toggle and saves in desktop.nvl; update events in update.nvl; journal, Launcher and Task Manager events in journalui.nvl, launcherui.nvl and taskmgrui.nvl",
            "Host suite 77 passed including new 85_toasts (add, cap at 3, expiry, click dismiss, toggle off, layout 100%/150%, each event and notices=0 in /settings.txt); QEMU proof at 100% and 150%: save toast, update check found, 3 stacked toasts, auto-hide, click dismiss and Show notices off; ISO 9,678,848 bytes, SHA-256 a64c9af3b56cc9b4c11c3fff68b534bafbe28c758a160bafdc80ddf6fba78bb2"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.52",
          "title": "Multiple desktops",
          "summary": "Adds up to 4 virtual desktops, each with its own windows. The task bar pager shows numbered buttons and + with the current desktop in purple; Win+Shift+Left/Right switch desktop and Win+Shift+Up adds one. New desktops start empty and switching away from an empty extra desktop removes it. The Launcher, Start menu and command palette appear on every desktop and open on the current desktop; the palette adds New desktop and Next desktop. Alt+Tab and task bar window buttons show only the current desktop. Windows keep position, size, snapped or maximised state on their own desktop, 12 slots are shared across all desktops, and session restore saves desktops with their windows in nvll-session 2 while version 1 files still load as a single desktop.",
          "points": [
            "Up to 4 virtual desktops with per-desktop windows; task bar pager with numbered buttons and +, purple selection fill and bar on the current desktop, click to switch or add",
            "Win+Shift+Left previous desktop, Win+Shift+Right next desktop, Win+Shift+Up new desktop; existing Win+Left/Right/Up/Down snapping, Win+V clipboard and Win+K palette unchanged",
            "Command palette adds New desktop and Next desktop; New desktop disabled with 4 desktops open at the cap, Next desktop disabled with Only one desktop when there is one desktop",
            "New desktops start empty; switching away from an empty extra desktop removes it, adding while on an empty extra desktop removes that empty desktop first, desktop 1 is never removed",
            "Launcher, Start menu and command palette appear on every desktop and open on the current desktop; Alt+Tab, switcher overlay and task bar window buttons show only current desktop windows; windows keep position, size, snapped or maximised state on their own desktop; 12 slots total across desktops; 100% and 150% scaling kept",
            "Session format nvll-session 2 adds desktop lines and a desktop index per window; version 1 files load as a single desktop; corrupt files give a clean boot; Restart restores desktops with their windows and Shut down stays clean",
            "Pure rules in os/kernel/desktoprules.nvl; session v2 in sessionrules.nvl; pager and per-desktop filtering in ui.nvl; shortcuts, clicks, palette actions and session save/load in desktop.nvl; key codes 0x307/0x308/0x309 in kbd.nvl",
            "Host suite 76 passed including new 84_desktops and updated 82_session/83_palette; QEMU proof at 100% and 150%: pager, two desktops with different windows, switch back, empty-desktop removal, Alt+Tab per desktop, palette desktop entries, pager clicks and restart restore across two desktops; ISO 9,674,752 bytes, SHA-256 fe192c2fef8e071d580e750b48150c1c07a855056a5df87a6f05cf1c9b0b1dbc"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.51",
          "title": "Command palette",
          "summary": "Adds a keyboard-opened command palette (Win+K) centered over the desktop. One text field filters every OS app, installed extension, window action and system action case-insensitively by substring, best match first, with Up/Down, Enter to run and Esc to close. Empty text shows recent apps then the first few apps. Window actions are disabled with No focused window when no window has focus; uninstalled extensions are hidden. Clicking a row runs it. Keeps snapping, clipboard history, session restore, Alt+Tab, 12 window slots and 100%/150% scaling.",
          "points": [
            "Win+K opens or closes a centered monochrome command palette with one text field and a list; purple only for focus border, cursor, selection and active marker",
            "Case-insensitive substring filter on command names, best match first (exact, prefix, word start, substring position); Up/Down move, Enter runs and closes, Esc closes with nothing done, clicking a row runs it; selection stays in view",
            "Empty text shows up to five apps, recent apps first then the first few apps",
            "Commands cover every OS app and every installed extension (opens it like the Apps tab), window actions on the focused window (Maximize, Snap left, Snap right, Minimize, Close) and system actions (Settings, Task Manager, Restart, Shut down); uninstalled extensions are hidden and window actions show No focused window when no window has focus",
            "Pure rules in os/kernel/paletterules.nvl; Win+K mapped to 0x306 in kbd.nvl; overlay, text field, clicks and actions in desktop.nvl; drawn last by ui.nvl",
            "QEMU proof on a fresh 0.3.51 disk at 100% and 150%: palette open, filtered list, Editor and Notes run, Snap window left, click row runs Editor, Esc closes with nothing done, and window actions disabled with No focused window when all windows are closed; host suite 75 passed including new 83_palette; ISO 9,668,608 bytes, SHA-256 6db76f2ecd9a63ceb1aeb52fa1efb44407d37aedd853db3b4bcf712e89929d34"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.50",
          "title": "Power menu and session restore",
          "summary": "Adds Restart and Shut down to the Start menu and restores the open window layout after a restart. Restart flushes pending Editor, Notes and Journal saves, writes /session.txt (at most 8 windows with kind, app, position, size, snapped or maximised state and focus), then reboots. On boot the windows reopen in the same places, clamped to the current screen above the task bar, with the saved focus; the Launcher and unknown or not-installed apps are skipped. Shut down flushes saves, clears the session and powers off, so the next boot is clean. A missing or corrupt file gives a clean boot.",
          "points": [
            "Restart and Shut down rows at the bottom of the Start menu in monochrome style, reachable with F10, arrows, Enter and Esc at 100% and 150%",
            "Pure session rules in os/kernel/sessionrules.nvl: nvll-session 1 header, window lines with kind, app, x, y, w, h, state, snap and focus, 8-window cap, unknown and not-installed apps skipped, Launcher skipped, corrupt or missing file gives a clean boot, clamping helpers",
            "Restart flushes pending Editor, Notes and Journal saves before writing /session.tmp, reading it back and swapping to /session.txt; Shut down flushes saves, removes /session.txt and powers off through ACPI; both show Saving... only when quick",
            "Boot restores windows with ui_restore_geometry in the saved rectangles, snapped and maximised state for the current scale, saved focus, and removes the one-shot session file; power.nvl holds reboot, ACPI power-off and halt",
            "Kept from 0.3.49: snapping, shared clipboard and history, 12 slots, Alt+Tab, task bar layout, 100% and 150% scaling and launcher tabs",
            "QEMU proof on a fresh 0.3.50 disk installed from the ISO: 100% with Editor snapped left, Notes maximised, focus on Editor, Restart restores all four windows in place with focus, Shut down powers off and the next boot is clean; flush checks read back alpha beta after Restart and gamma delta after Shut down; 150% power menu fits and Esc closes; host suite 74 passed including new 82_session; ISO 9,662,464 bytes, SHA-256 5bab559c6b1a22dbb0401119f90b43aa67c5bf628510cedf9aa3d6db2a69a739",
            "Update path proven at that release on installed disks ending at 0.3.50 (0.3.43 and 0.3.50): check, download, hash match, apply, reboot, user files kept; see the 0.3.64 notes for the current proof and reboot-safe apply"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.49",
          "title": "Shared clipboard history",
          "summary": "Adds one shared text clipboard for the whole OS with an 8-entry RAM-only history. Ctrl+C, Ctrl+X and Ctrl+V work in Editor, Notes, Journal, Terminal, Read, Search, Browser address bar, Settings fields and Task Manager search. Win+V or the task bar clipboard button opens a monochrome history panel; arrows and Enter pick an entry and paste it into the focused text field, Delete removes an entry and Esc closes. Duplicates move to the top, each entry is cut to 4096 bytes, and history is cleared on reboot and never written to disk.",
          "points": [
            "Shared clipboard history in os/kernel/editbuf.nvl: 8 entries, newest first, duplicates moved to the top, 4096-byte cap per entry, RAM only and cleared on reboot",
            "Win+V (0x305) in kbd.nvl and a 28 px clipboard tray button in ui.nvl open the panel; arrows, Home/End, Enter, Delete and Esc work, with plain empty and no-text-focus messages",
            "Ctrl+C/X/V wired in Editor, Notes, Journal, Terminal input line, Read (copy; cut/paste show read only), Search query, Browser address bar, Settings fields and Task Manager search; Launcher and non-text windows ignore paste",
            "Monochrome panel with purple only for selection, focus and cursor; task bar layout, 12 slots, Alt+Tab, snapping, 100% and 150% scaling and launcher tabs kept",
            "QEMU proof on a fresh 0.3.49 disk at 100% and 150%: copy in Editor, paste in Notes, history panel, picking an older entry, Delete, Esc, task bar button, empty state, Terminal to Browser, Search, Task Manager and Launcher; host suite 73 passed including new 81_clipboard; ISO 9,644,032 bytes, SHA-256 3774911ce7d6c9f7a0776ba6dc3548d74692e0f771db6a81447d922489914d87"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.48",
          "title": "Window snapping",
          "summary": "Adds window snapping by drag and keyboard. Drag a window to the left or right edge for a half, to a corner for a quarter, or to the top edge to maximise; drag it away to restore its previous size. A grey and purple outline previews the target. Win+Left/Right snap halves, Win+Up maximises or moves a half to its top quarter, Win+Down restores or minimises, and corners use Win+Left/Right then Win+Up/Down. Works for all window kinds and keeps 12 slots, Alt+Tab, task bar layout, 100% and 150% scaling and all 0.3.47 layouts.",
          "points": [
            "Pure rules in os/kernel/snaprules.nvl: modes none, left/right halves, four quarters and maximised; desktop partition above the task bar; 24 px edge zones with corners first; keyboard transitions; restore-fit clamping",
            "Drag snapping in ui.nvl: left/right edge half, corner quarter, top edge maximise, 4 px drag-away restore of the previous rectangle proportionally under the pointer, saved restore rects and snap state per slot",
            "Grey and purple outline preview while near an edge (2 px purple accent outline with inner grey frame), purple only for focus, selection and cursor",
            "Win+Left/Right halves, Win+Up maximises or moves a half to its top quarter, Win+Down restores or minimises, corners use Win+Left/Right then Win+Up/Down; Super/Win tracking in kbd.nvl",
            "Snapped sizes never negative or overlapping the task bar on small screens and at 150%; scale changes recompute snap rects; launcher and app contents unchanged",
            "QEMU proof on a fresh 0.3.48 disk installed from the ISO at 100% and 150%: before, preview outline, half and quarter snaps, drag restore, Win+Left/Right/Up/Down and maximise/restore/minimise; host suite 72 passed including new 80_snap; ISO 9,639,936 bytes, SHA-256 4ede77eda7c7a770febac4dbea91f8b9543897e10aefd76145407b0a6fb027ba"
          ]
        },
        {
          "date": "2026-12-18",
          "version": "0.3.47",
          "title": "nvll Launcher Home and Apps",
          "summary": "Brings the full nvll Launcher into nvll OS, matching nvll Launcher 0.8.0. The Launcher window stays a single window and now has two tabs, Home and Apps. Home shows a big clock and local date, a time-of-day greeting, a Continue where you left off row of recently opened apps that open with one click, and four widgets fed by real OS data: open Tasks and count, latest Journal entry, version and latest release, and free space and memory. Missing data shows a plain not installed or not checked state. Apps is one list of all 17 apps with shared 0.3.46 icons, including all six extensions in the same tab. Arrow keys and Enter work in both tabs, F2 switches tabs, and purple stays limited to focus, selection and cursor.",
          "points": [
            "Two tabs, Home and Apps, in the single Launcher window (kind 11) opened from the desktop icon, task bar and Start menu; F2 switches tabs, arrow keys and Enter work in both, focus ring stays visible",
            "Home: scale-3 clock and full local date from the OS clock, time-of-day greeting, Continue where you left off row (last 4 opened apps, newest first, deduplicated, one click opens), four real-data widgets (Tasks open count and first open items from /tasks.txt, latest Journal entry from /journal, System version and latest release, Storage free space and memory) refreshing on open, tab switch, F5 and once a second",
            "Apps: one 3-column paged list of all 17 apps with shared icons, 11 built-ins and all six extensions in the same tab with installed/not installed labels, name search, Enter or click opens or installs, Install/Remove button or Delete removes with confirmation, footer count 11 plus installed extensions",
            "Pure rules in os/kernel/launcherrules.nvl for tabs, all 24 greeting hours, recent list push/dedupe/cap, fixed 17-entry order, extension slots and widget text; recent push in desktop_open_app",
            "QEMU proof on a fresh 0.3.47 disk installed from the ISO: all six extensions installed through the Apps tab, tasks/notes/journal fixtures injected, Home and Apps screenshots at 100% and 150%, F2 switch, arrow keys + Enter opening Notes, Home recent row updating and one-click recent open; host suite 71 passed including new 79_launcher; ISO 9,635,840 bytes, SHA-256 e282417d47a9d4ff62d8622a880ab4e780a2acbf0b6d2eaf7157ccb346464a89"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.46",
          "title": "Shared app icons",
          "summary": "Adopts the shared nvll Launcher monochrome icon set inside nvll OS, offline. The 18 shared 16x16 icons from apps/nvll-app-icons.json are copied into the OS and drawn by one small routine in ink #EDEDEF or muted #9A9C9F. They appear on desktop icons, Start menu rows, task bar buttons, window title bars, the Launcher app grid and extension list, the Alt+Tab task switcher and Task Manager process rows and details. Task Manager gets its own custom 16x16 bar graph glyph; purple stays limited to focus, selection and cursor. Every app function, layout and 0.3.45 fix is kept.",
          "points": [
            "Shared icon JSON (schema 1, grid 16, 18 icons) copied offline to os/kernel/nvll-app-icons.json; tools/genappicons.py builds os/kernel/appicons.nvl with 304 bit rows and a --check mode",
            "One routine app_icon_draw(kind, x, y, rgb, scale) draws the icons in ink #EDEDEF or muted #9A9C9F on desktop icons, Start menu rows, task bar Launcher/window/tray buttons, window title bars, the Launcher app grid and extension list, the Alt+Tab task switcher overlay, and Task Manager process rows and details",
            "Task Manager-only custom 16x16 bar graph glyph (four bars at columns 3, 7, 11 and 14, rows 4 to 13, label Bar graph); About has no shared entry and uses the shared nvll-launcher App grid icon",
            "0.3.45 layout fixes kept and task bar adjusted for icons: Launcher button 92 px, window buttons from 188 px, tray Settings 92 px, Task Manager compact columns at 150% retuned to 124/54/42/34/50/50/50/50 px so the icon and full Task Manager name fit",
            "QEMU proof on a fresh 0.3.46 disk at 100% and 150% covering desktop, Start menu, Launcher apps and extensions, Files, Notes, Tasks, Board, Task Manager Processes/Performance/About and the Alt+Tab switcher; host suite 70 passed including new 78_appicons; ISO 9,623,552 bytes, SHA-256 f20c8c4d13bada8381fd59c818753eaf493d9976323929309a6b55dcca9c4167"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.45",
          "title": "UI refresh",
          "summary": "Refreshes the nvll OS interface to match the refreshed nvll Launcher 0.7.0 and site: flat panels, thin 1 px borders, clean title bars and a shared palette of #0F0F10 background, #191A1B panels, #222325 raised controls, #2E2F32 borders, #EDEDEF text and #9A9C9F muted text. Purple is used only for focus, selection, cursor and small active markers. The desktop, task bar, Start menu, window chrome, uiw.nvl widgets and every built-in app, extension and Task Manager move to the new style, with layout glitches fixed at 100% and 150%.",
          "points": [
            "Shared palette and flat style across desktop, task bar, Start menu, window chrome, menus, uiw.nvl widgets and every built-in app, extension and Task Manager; purple only for focus, selection, cursor and small active markers",
            "Layout fixes: Task Manager compact table at 150%, clipped About and footer text, Start menu fit at 150%, and wallpaper watermark overlap with three icon columns; Read and Player library selection syncs to the opened path",
            "Board drawing palette changed from purple to neutral greys (0x6B6D70 dark, 0xC9CACC light); test 63_board updated to match",
            "QEMU proof on a fresh 0.3.45 disk at 100% and 150%: desktop, Start menu, Launcher apps and extensions, Files, Editor, Read, Player, Compress, Notes, Settings, Task Manager (Processes, Performance, About), Tasks, About, Journal, Today, Search, Board, Tables and Browser loaded; install and extension setup",
            "Host suite 69 passed, including 64_palette and updated 63_board; ISO 9,623,552 bytes, SHA-256 112c78ede01433772566783d52f7ceb11369b90d40a61f85ec08b4838000fef1"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.44",
          "title": "Task Manager",
          "summary": "Adds nvll Task Manager, a built-in app with Processes, Performance and About pages, an overview strip of small live monochrome curves and a status bar. It shows real per-app CPU ticks as recent percent, heap bytes, 512-byte disk read/write counters, network frame bytes and window count; unmeasured values are left out. Sortable columns, search, details and End task with confirmation close every window of an app. A desktop icon, Start menu entry, Launcher cell, task bar button and Ctrl+Shift+Esc open or focus it.",
          "points": [
            "Built-in Task Manager window (kind 18): Processes, Performance, About, overview strip, status bar; desktop icon, Start menu, Launcher, task bar and Ctrl+Shift+Esc open or focus",
            "Real readings only: CPU ticks around app calls shown as percent over a 1 s sample, heap bytes charged through kmalloc, 512-byte disk read/write sectors, network frame bytes and window counts; no estimates or unmeasured values",
            "Processes table with sortable columns (Process, CPU, Mem, Disk R/W, Net TX/RX, Win), search, details view, and End task confirm that closes every window of that app (proven with two Files windows)",
            "Performance page with monochrome CPU curve, memory bar, disk and network curves and real peaks; About shows OS version, one 8254-timed processor, usable RAM/heap, uptime and what is read or left out",
            "QEMU proof on a fresh 0.3.44 disk at 100% and 150%, including compact table layout at 150% and task bar focus; host suite 69 passed including 77_taskmgr"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.43",
          "title": "Browser tabs",
          "summary": "Adds tabs to the nvll Browser. Each tab keeps its own address, loaded page, scroll position, back/forward history and link list; Ctrl+T, Ctrl+W, Ctrl+Tab, Ctrl+Shift+Tab, Ctrl+L, Ctrl+click and middle-click work, with up to 8 tabs per window and 16 tabs in total within 24 MiB.",
          "points": [
            "Tab bar with short titles, active tab mark, click to switch and click x to close; closing the last tab opens a fresh blank tab",
            "Each tab keeps address, loaded page, scroll, back/forward history and link list; back, forward, reload and link following act on the active tab only",
            "Ctrl+T new tab, Ctrl+W close tab, Ctrl+Tab and Ctrl+Shift+Tab move between tabs, Ctrl+L focuses the address bar; Ctrl+click or middle-click a link opens it in a new tab",
            "Cap 8 tabs per window and 16 tabs in total within 24 MiB; full shows the plain line no room for another tab; closed tab blocks return to a free list",
            "QEMU proof on a fresh 0.3.43 disk at 100% and 150%: two tabs with scroll restore, link follow and back, close tab and last tab, Ctrl+click new tab, real HTTPS in a tab; update path 0.3.41 to 0.3.43 keeps files",
            "Fresh 0.3.43 disk; host suite 68 passed including 76_browsertabs"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.42",
          "title": "Several windows of the same app",
          "summary": "Allows several windows of Files, Editor, Notes, Terminal, Browser and all six extensions at once, each with its own state. Adds New window in the start menu, desktop right-click menu and icon menu, Shift+click and Launcher new-window opens, numbered task bar labels, compact labels when narrow, and the plain no-room notice when all 12 slots are full.",
          "points": [
            "Up to 12 windows; Files, Editor, Notes, Terminal, Browser and Tasks, Journal, Today, Search, Board, Tables each keep per-window state",
            "New window in the start menu, desktop right-click menu and icon menu; Shift+click a desktop icon; Launcher opens a new window",
            "Task bar labels same-app windows (Files 1, Files 2; compact labels when narrow); Alt+Tab, focus, move, resize, minimise, maximise and close work per window",
            "All 12 slots full shows the plain no room for another window notice and the system keeps running; 100% and 150% checked",
            "QEMU proof: two each of Files, Editor, Notes, Terminal and Browser keep state and close independently; 12 extension windows open; reboot keeps saved files at 100% and 150%",
            "Fresh 0.3.42 disk; host suite 67 passed including 75_winctx"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.41",
          "title": "Tables cell view, Notes drag select and Journal 64 KiB",
          "summary": "Polishes three limits: Tables shows and edits the full focused cell with a footer view line, Shift+Left/Right horizontal scroll and a wide edit input; Notes supports mouse-drag selection with cut/copy/paste; Journal raises its buffer from 6144 bytes to 65536 bytes (64 KiB).",
          "points": [
            "Tables footer cell view line shows the full selected cell and position counter",
            "Shift+Left/Right scrolls the focused cell in 8-character steps; Enter/F2 opens a wide edit input",
            "Tables arrows, edit, add/delete row, sort and Ctrl+S kept; checked at 100% and 150%",
            "Notes click-and-drag selection with Ctrl+C/X/V; checked at 100% and 150%",
            "Journal 64 KiB buffer with plain over-limit error; checked at 100% and 150%",
            "QEMU update path proven from 0.3.39 to 0.3.41: check, download, hash match, apply, reboot, user file kept"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.40",
          "title": "Public HTTPS TLS fixes and Browser page cap",
          "summary": "Fixes TLS so ordinary public HTTPS sites load in the Browser: adds AES-128-GCM, P-256 key shares, TLS 1.2 SHA-384/AES-GCM and new pinned roots, and raises Browser HTML to 1 MiB.",
          "points": [
            "example.com loads via pinned SSL.com TLS ECC Root CA 2022",
            "bing.com loads with TLS 1.3 AES-128-GCM and P-256; www.bing.com verifies via DigiCert Global Root G3",
            "TLS 1.2 ECDHE AES-GCM SHA-256/384 and NewSessionTicket transcript",
            "Chains up to 16 certificates and 48 KiB; 30,658-byte chain proof",
            "github.com loads with a lazy 1 MiB Browser HTML buffer",
            "Bad certificate refused with a plain line; HTTP still loads",
            "Fresh disk QEMU proof: example.com, wikipedia.org plus link, github.com, bing.com"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.39",
          "title": "Editor and Notes 64 KiB text limit",
          "summary": "Raises the nvll Editor and Notes text limit from 6144 bytes to 65536 bytes (64 KiB), matching Read. Large files scroll, edit, undo and save, with plain errors above the cap.",
          "points": [
            "Editor and Notes open, edit and save files up to 64 KiB",
            "Editor Save As writes a large file copy",
            "Wheel, scroll bar, drag select, clipboard and undo work on large files",
            "Plain error for files over 65536 bytes and paste that would pass it",
            "Notes keeps the 64 KiB limit under /notes",
            "100% and 150% scale checked in QEMU"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.38",
          "title": "150% scale layout pass and Files checks",
          "summary": "Fixes desktop icons, the start menu and task bar buttons at 150%. Re-checks Files and Editor mouse behaviour at 100% and 150%.",
          "points": [
            "Desktop icon grid wraps at 150%",
            "Start menu fits with all six extensions",
            "Task bar buttons stop before the tray",
            "Files Shift range and Ctrl+click checked",
            "Mouse wheel checked in Files and Editor"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.37",
          "title": "Time zones, daylight saving, NTP sync and static IP",
          "summary": "Adds half and quarter-hour time zones, named daylight saving rules, NTP time sync with a CMOS write and static IPv4 settings.",
          "points": [
            "Half and quarter-hour time zones",
            "DST rules for Sydney, London and New York",
            "NTP sync via pool.ntp.org",
            "DHCP and static IPv4 settings",
            "Settings saved atomically"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.36",
          "title": "Verified app paths, Terminal scrollback and Editor word select",
          "summary": "Re-checks the shared-widget app paths and fixes the New folder key and Terminal paste. Adds Terminal scrollback and double-click word select in Editor.",
          "points": [
            "Terminal keeps 256 lines of scrollback",
            "Shift+PageUp and Shift+PageDown in Terminal",
            "Double-click selects a word in Editor",
            "Plain N makes a new folder in Files",
            "Terminal paste skips CR/LF",
            "Files copy, cut and paste re-checked"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.35",
          "title": "Safe updates with rollback",
          "summary": "Splits the loader and compressed kernel, backs up the old kernel before apply and rolls back with plain messages when an update fails or is cut short.",
          "points": [
            "Stable UEFI loader stub",
            "Kernel stored compressed as NVLL.KER",
            "Backups NVLL.OLD, NVLLO.SHA and BOOTX64.OLD",
            "Temp write NVLL.NEW, hash check and swap",
            "FAT16 EFI partition",
            "Fallback messages for incomplete or failed updates"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.34",
          "title": "One toolkit for the older four apps",
          "summary": "Moves Files, Editor, Terminal and Settings onto the shared uiw.nvl toolkit so every app has the same look and widgets.",
          "points": [
            "Files, Editor, Terminal and Settings use uiw.nvl",
            "Shared list rows, path bar, scroll bars and buttons",
            "Shared input line, Save As, Rename and delete dialogs",
            "Existing features and keys kept"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.33",
          "title": "nvll Tables",
          "summary": "Adds the sixth extension, a CSV spreadsheet editor with a file list, grid editing, row add and delete, sorting and save.",
          "points": [
            "Sixth extension: nvll Tables",
            "Open, edit and save CSV in a grid",
            "Add and delete rows, sort by column",
            "Quoted fields and plain error lines",
            "Limits: 64 KiB, 128 rows, 8 columns"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.32",
          "title": "Neutral restyle",
          "summary": "Restyles the whole desktop to the nvll Launcher neutral palette. Purple stays only as a small accent for focus, selection and the cursor.",
          "points": [
            "Black, white and grey palette",
            "Purple only for focus, selection and cursor",
            "All apps restyled to match Launcher",
            "Board canvas keeps its colours"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.31",
          "title": "nvll Board",
          "summary": "Adds the fifth extension, a mouse whiteboard with pen colours, a 640x360 canvas, BMP save and load, and a paged Launcher grid.",
          "points": [
            "Fifth extension: nvll Board",
            "640x360 canvas with pen colours",
            "Save and load /board.bmp",
            "Launcher grid pages when full"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.30",
          "title": "nvll Search",
          "summary": "Adds the fourth extension, a read-only text search over user folders with path and line results and a 200-result cap.",
          "points": [
            "Fourth extension: nvll Search",
            "Case-insensitive plain-text search",
            "Results sorted by path and line",
            "Enter opens a result in Read",
            "Cap of 200 results"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.29",
          "title": "nvll Today",
          "summary": "Adds the third extension, a read-only dashboard with a greeting, open task count and latest journal entry.",
          "points": [
            "Third extension: nvll Today",
            "Greeting by local hour",
            "Open task count and latest journal entry",
            "Reads Tasks and Journal files",
            "F5 refreshes the view"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.28",
          "title": "nvll Journal",
          "summary": "Adds the second extension, a daily journal with one plain-text entry per day and its own editing buffer.",
          "points": [
            "Second extension: nvll Journal",
            "One entry per day in /journal/YYYY-MM-DD.txt",
            "Undo, selection and shared clipboard",
            "Ctrl+N creates today's entry",
            "Removing Journal keeps entries"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.27",
          "title": "nvll Launcher, extensions and nvll Tasks",
          "summary": "Adds nvll Launcher with an app grid and search, an extension mechanism saved in /extensions.txt, and the first extension nvll Tasks.",
          "points": [
            "Launcher app grid and search",
            "Extensions page installs and removes optional apps",
            "/extensions.txt stores installed names",
            "First extension: nvll Tasks",
            "Removing an extension keeps its files"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.26",
          "title": "nvll Browser",
          "summary": "Adds a small text web browser with an address bar, HTTP and HTTPS fetch, readable HTML text and numbered links.",
          "points": [
            "Text web browser with address bar",
            "HTTP and HTTPS fetch with redirects",
            "HTML stripped to readable text",
            "Numbered links under the page",
            "Wheel and scroll bar; Back returns",
            "256 KiB page cap"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.25",
          "title": "nvll Player",
          "summary": "Adds an image viewer for PNG and BMP and a WAV player with AC97 sound.",
          "points": [
            "Image viewer for PNG and BMP",
            "WAV player with AC97 sound",
            "Fit, zoom and pan images",
            "Caps: 1 MiB image, 1024 pixels per side",
            "Enter on .png, .bmp or .wav opens Player"
          ]
        },
        {
          "date": "2026-12-17",
          "version": "0.3.24",
          "title": "nvll Read",
          "summary": "Adds a read-only text viewer with a library pane, wrapped text, three text sizes and a 64 KiB cap.",
          "points": [
            "Read-only text viewer",
            "Library pane and wrapped text",
            "1x, 1.5x and 2x text size",
            "Wheel, scroll bar and line footer",
            "64 KiB file cap"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.23",
          "title": "nvll Compress and standard ZIP",
          "summary": "Adds nvll Compress with a file browser and archive viewer, plus a stored-method ZIP writer and reader with CRC-32.",
          "points": [
            "Compress window: browser and archive viewer",
            "Stored ZIP writer with folders and CRC-32",
            "Extract all or one entry",
            "Bad CRC, unsupported method and unsafe names refused",
            "PC-made ZIPs open and extract"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.22",
          "title": "Shared UI toolkit and nvll Notes",
          "summary": "Adds the shared uiw.nvl widget toolkit and nvll Notes with plain-text notes under /notes.",
          "points": [
            "uiw.nvl shared widgets and palette",
            "New Notes app with /notes/<name>.txt",
            "6144-byte notes buffer with undo and clipboard",
            "Notes save, new and delete",
            "Toolkit used by later apps"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.21",
          "title": "Online update and atomic settings",
          "summary": "Proves update download and apply from the public site, refuses bad or missing hashes and saves /settings.txt atomically.",
          "points": [
            "update download from the public site",
            "update apply writes the verified EFI partition",
            "Bad or missing manifest hash refused",
            "Settings saved via /settings.tmp and /settings.old",
            "0.3.20 to 0.3.21 update proof"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.20",
          "title": "Files copy, move, multi-select and mouse wheel",
          "summary": "Adds marked sets, copy, cut, paste and recursive folder delete to Files, plus mouse wheel and scroll bars.",
          "points": [
            "Marked set with Space, Shift and Ctrl+click",
            "Copy, cut and paste files and folders",
            "Recursive folder delete and rollback",
            "Name clash and self-copy refusal",
            "Mouse wheel and scroll bars in Files and Editor"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.19",
          "title": "Editor and Files basics",
          "summary": "Adds undo, selection, clipboard and mouse placement to Editor, nested folders and 256-entry folders to Files, and fixes middle click.",
          "points": [
            "Editor undo/redo, selection and clipboard",
            "Ctrl shortcuts and mouse placement",
            "Nested folders in Files",
            "256-entry folders and 256 inodes on new disks",
            "Middle click no longer opens context menus"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.18",
          "title": "Settings and desktop polish",
          "summary": "Adds the Settings window, saved display scale and time zone, tray clock, desktop icons and Files scrolling.",
          "points": [
            "Settings window: Display, Time, Network, Storage, About",
            "Display scale and time zone saved in /settings.txt",
            "Tray local clock, network dot and Settings button",
            "Desktop menu adds Settings and About",
            "Files scrolls long folders with a position count"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.17",
          "title": "Files and Editor",
          "summary": "Gives Files and Editor real file work with plain errors, dialogs, keyboard editing and Save As.",
          "points": [
            "Editor editing keys, Save As and New",
            "Files rename, delete and new folder dialogs",
            "Plain error messages",
            "Files list with names, sizes and path bar",
            "Editor scrolls long lines and marks unsaved changes"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.16",
          "title": "Keyboard and desktop basics",
          "summary": "Adds keyboard focus, Alt+Tab, Alt+F4, F6 task bar, F10 start menu, four open apps, a desktop menu and the task bar clock.",
          "points": [
            "Keyboard focus and purple focus frame",
            "Alt+Tab, Alt+F4, F6 task bar and F10 start menu",
            "Files, Editor, About and Terminal open together",
            "Desktop right-click menu and New folder",
            "Task bar CMOS clock in UTC",
            "Files type-ahead",
            "150% back to 100% restores windows"
          ]
        },
        {
          "date": "2026-12-16",
          "version": "0.3.15",
          "title": "Window manager",
          "summary": "Adds the window manager, move and resize, minimise and maximise, start menu apps, 1024x768 mode and fixes for PRF and call stack issues.",
          "points": [
            "Move, resize, minimise, maximise and restore",
            "Six window slots with focus and task bar buttons",
            "Start menu with app list and Display switch",
            "1024x768 GOP mode and 150% scaling",
            "PRF buffer overflow and call-space fixes"
          ]
        },
        {
          "date": "2026-12-14",
          "version": "0.3.14",
          "title": "TLS 1.2 handshake",
          "summary": "Fixes the PRF buffer overflow so TLS 1.2 completes, and adds the sixth certificate anchor.",
          "points": [
            "TLS 1.2 ECDHE ChaCha20-Poly1305 handshake works",
            "DigiCert TLS RSA4096 Root G5 added",
            "PRF buffer overflow fixed",
            "https12 forces TLS 1.2 for proof",
            "github.com fetched over TLS 1.2"
          ]
        },
        {
          "date": "2026-12-14",
          "version": "0.3.13",
          "title": "Network security holes closed or named",
          "summary": "Extends RSA to 8192 bits and SHA-384/512, adds CRL checking, refuses P-521 by name and writes TLS 1.2.",
          "points": [
            "RSA keys up to 8192 bits",
            "RSA with SHA-384 and SHA-512",
            "CRL fetch, verify and revoked serial refusal",
            "ECDSA P-521 refused by name",
            "TLS 1.2 written but disabled in this build"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.12",
          "title": "File system and console reliability",
          "summary": "Records why file appends fail, writes what fits, reports short writes and stops the console from dropping keys.",
          "points": [
            "fs_append records reason codes for fsdiag",
            "Partial append writes what fits",
            "write reports a short write",
            "Terminal and shell lines up to 250 characters",
            "Keyboard queue holds 256 keys"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.11",
          "title": "Update from the public site",
          "summary": "Adds RSA verification to the TLS client so the updater can read the public site over HTTPS.",
          "points": [
            "RSA PKCS#1 v1.5 and RSA-PSS verification",
            "ISRG Root X1 added to the root list",
            "TLS record carry fixed for large downloads",
            "Updater reads stable-os.json on the public site",
            "0.3.9 update check to 0.3.10 served from the site"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.10",
          "title": "Version order fix",
          "summary": "Compares versions as numbers so 0.3.10 is newer than 0.3.9, and publishes fixed release images.",
          "points": [
            "Versions compared as numbers",
            "0.3.10 is newer than 0.3.9",
            "Release images rebuilt with the fix",
            "Target image for the 0.3.9 update proof"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.9",
          "title": "Download recovery and disk update",
          "summary": "Adds a TCP retransmit timer, stall watchdog, Range resume and proves update apply on an installed disk.",
          "points": [
            "TCP retransmit timer and stall watchdog",
            "Range resume after six seconds of silence",
            "update apply version compare fixed",
            "0.3.9 to 0.3.10 update and reboot proven",
            "fs_rename keeps the leaf name"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.8",
          "title": "Update target release",
          "summary": "Version marker used as the 0.3.7 update target while the disk install and update path were tested.",
          "points": [
            "Version 0.3.7 updates to",
            "Manifest points at the 0.3.8 image",
            "Version bump only"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.7",
          "title": "Install to disk",
          "summary": "Adds install to a GPT disk with an EFI system partition and nvlfs, and update apply that keeps files.",
          "points": [
            "install writes GPT, EFI partition and nvlfs",
            "install yes confirmation",
            "Boots from disk without the ISO",
            "update apply writes the EFI partition",
            "ATAPI disc reader copies the boot image"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.6",
          "title": "Update target release",
          "summary": "Version marker used as the 0.3.5 update target. One source builds 0.3.4, 0.3.5 and 0.3.6.",
          "points": [
            "Version 0.3.5 updates to",
            "One source builds 0.3.4, 0.3.5 and 0.3.6",
            "Range header fixes"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.5",
          "title": "Update target and range fixes",
          "summary": "Version marker for the 0.3.4 update plus Content-Range and header case fixes on the download path.",
          "points": [
            "Version 0.3.4 updates to",
            "Content-Range read in any case",
            "Header names matched in any case",
            "Range number parsed"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.4",
          "title": "The download finishes",
          "summary": "Fixes the TLS record guard and download resume so a full ISO download completes and hashes correctly.",
          "points": [
            "Download resumes at the last byte with Range",
            "Content-Length is authoritative",
            "32 KiB range version removed",
            "update debug diagnostics",
            "COM1 key input for headless tests",
            "9 MiB file test for double indirect blocks"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.3",
          "title": "Big files and the updater",
          "summary": "Adds nvlfs version 2 with indirect blocks and the update check, download and apply commands.",
          "points": [
            "nvlfs version 2 with indirect blocks",
            "Files up to the disk size (64 MiB cap)",
            "update check, update download and update apply",
            "Manifest and .part rename on success",
            "TCP send and receive fixes"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.2",
          "title": "HTTPS with certificate checks",
          "summary": "Adds a hand-written TLS 1.3 client, HTTPS with certificate chain, host name and date checks, and four pins.",
          "points": [
            "Hand-written TLS 1.3 client",
            "X25519, HKDF and ChaCha20-Poly1305",
            "Certificate chain, host name and date checks",
            "Four pinned roots",
            "https command and fetch over HTTPS"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.1",
          "title": "Compiler fix and crypto floor",
          "summary": "Fixes the small-aggregate compiler fault and adds the crypto primitives with test vectors on the real machine.",
          "points": [
            "Small-aggregate compiler fix",
            "SHA-256, X25519, ChaCha20-Poly1305 and P-256 verification",
            "RDRAND with a clock fallback",
            "crypto command runs test vectors"
          ]
        },
        {
          "date": "2026-12-12",
          "version": "0.3.0",
          "title": "Networking",
          "summary": "Adds PCI scanning, Intel e1000 and PCnet drivers, IPv4, DHCP, DNS and a TCP client with shell commands.",
          "points": [
            "PCI bus scan",
            "Intel e1000 and PCnet-FAST III drivers",
            "ARP, IPv4, ICMP and UDP",
            "DHCP client and DNS A records",
            "TCP client and network shell commands"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "0.2.0",
          "title": "Desktop, storage and apps",
          "summary": "Adds the desktop with windows and task bar, ATA storage and nvlfs, and the Files, Editor, About and Terminal apps.",
          "points": [
            "Desktop with windows, task bar and start menu",
            "PS/2 mouse pointer",
            "ATA PIO storage and nvlfs file system",
            "8 MiB memory disk fallback",
            "Files, Editor, About and Terminal apps"
          ]
        },
        {
          "date": "2026-12-11",
          "version": "0.1.0",
          "title": "First public release",
          "summary": "The first bootable nvll OS ISO with its own UEFI loader, .nvl kernel, shell, paging and heap.",
          "points": [
            "Own UEFI loader, kernel and shell in .nvl",
            "PS/2 keyboard, timer and line editor",
            "Paging, heap and memory map",
            "Bootable UEFI ISO for QEMU",
            "SHA-256 published with the release"
          ]
        }
      ],
      "notIncluded": [
        "VirtualBox steps are written down but not tested here for the current builds; QEMU with OVMF is the tested path. The owner booted 0.1.0 on VirtualBox 7.2.18 with EFI on and 256 MB.",
        "The 1280x800 firmware fallback is proven with a test build that skips 1024x768 in QEMU OVMF, not on a real machine whose firmware omits the mode.",
        "There is no Wi-Fi support and no wireless adapter driver. The PCnet-FAST III card stalls after one received frame; use Intel PRO/1000 MT Desktop in VirtualBox or e1000 in QEMU.",
        "The keyboard is scan code set 1 with a US English layout only. There is no keyboard layout switch. Keyboard, mouse and timer are polled, not interrupt driven.",
        "Editor, Notes and Read stop at 64 KiB (65536 bytes) per file. The shared clipboard keeps 8 entries of up to 4096 bytes in RAM only; it is cleared on reboot and never written to disk. Editor and Notes undo history uses a 640 KiB pool, which keeps about 9 undo steps on a nearly full 64 KiB file. Journal uses a 64 KiB buffer with its own 640 KiB undo pool. Browser stops at 1 MiB of HTML, 256 KiB of rendered text and 64 links per tab, holds at most 8 tabs per window and 16 tabs in total within 24 MiB, Search at 200 results, and Tables at 64 KiB / 128 rows / 8 columns / 120 bytes per cell.",
        "TLS gaps: nine pinned roots; no TLS 1.3 AES-256-GCM-SHA384 or HelloRetryRequest; TLS 1.2 is secp256r1 only with no CBC or RSA key exchange; chains stop at 16 certificates and 48 KiB; no OCSP, no Certificate Transparency, no session resumption or 0-RTT; HTTP/1.1 only. A CRL fetch buffers 16 KiB and 64 serials, so a 1.2 MB DigiCert CRL is not decoded. ECDSA P-521 and RSA keys over 8192 bits are refused with a plain message.",
        "The TLS client has no constant-time guarantee and no fuzzing. The certificate clock comes from a plain HTTP Date header. The Browser does not fetch CRLs; the shell CRL fetcher buffers 16 KiB and 64 serials and uses HTTP.",
        "Tables uses equal-width columns and clips long cell text at 100% and 150%. There is no horizontal table scroll.",
        "The desktop has 12 window slots. Files, Editor, Notes, Terminal, Browser and the extensions allow several windows at once; About, Settings, Compress, Read, Player and Launcher stay single. When all 12 slots are full, a new window shows no room for another window and the system keeps running. Desktop icons are fixed in place. A middle click does nothing.",
        "Display resolution is fixed by firmware (1024x768 when listed, otherwise the firmware mode such as 1280x800). 100%, 125% and 150% scale are offered.",
        "nvlfs has no journal, permissions or timestamps and is capped at 64 MiB. Install rewrites the whole disk with a fixed layout. A memory disk loses files at reboot.",
        "The TCP client handles one connection at a time, with no window scaling and no reassembly beyond a contiguous stream.",
        "NTP sync uses pool.ntp.org. The QEMU proof used a local NTP responder because the sandbox blocked outbound UDP 123, so a live public NTP server was not contacted in that proof.",
        "Update download and apply were not re-run on every release. The latest proven end-to-end paths include 0.3.43 to 0.3.64, 0.3.62 to 0.3.64, 0.3.73 to 0.3.74, 0.3.74 to 0.3.75 and 0.3.75 to 0.3.76 (at 125% and at 100%) and 0.3.76 to 0.3.77 (at 150%) and 0.3.77 to 0.3.78 (at 125%); older releases were not re-run separately. In 0.3.64 and later, update apply can run after a restart because it reads the manifest again and rechecks size and SHA-256. Older installed versions still need update apply in the same session as update download.",
        "Session restore saves at most 8 windows to /session.txt and never restores the Launcher. Restored Editor, Notes and Journal windows open empty: window layout and state are restored, not file contents. A missing or corrupt /session.txt gives a clean boot.",
        "No accounts, no cloud sync, no legacy BIOS boot (UEFI only). Sound is PC speaker blips plus PCM WAV playback through AC97; the blips have no volume control and only one tone plays at a time.",
        "The 5-minute idle lock was waited out in QEMU at 125% and 150% in 0.3.78 (serial logs lock idle 306177 ms waited 300,000 ms at 125% and lock idle 306577 ms waited 300,000 ms at 150%) and at 100% in 0.3.77. The growing wrong-password wait was proved at 100%, 125% and 150% in QEMU (Wait 30 at all three scales; at 125% Wait 29, Wait 60, Wait 120 and Wait 120 again after another wait), and the recovery-code screen with countdown was shown at 125%. The wait and wrong count are kept in RAM only, so a reboot clears them; waiting out a wait keeps the count. Old 0.3.76 /lock.txt files still have no recovery code until changed.",
        "Trash items live under /trash on the same disk and take disk space until emptied; there is no automatic cleanup or Trash size limit beyond the disk. Restore never overwrites an existing name, and Trash is not encrypted or hidden from Terminal commands.",
        "Editor and Notes keep at most 8 tabs per window and all open Editor and Notes tabs share a 24 MiB text memory cap; a new tab over either limit shows a plain notice. Each tab keeps the 64 KiB per-file text cap, and each tab allocates one 720,896-byte text and undo block, so the practical shared limit is 34 live tabs across all windows.",
        "Home recent files live in memory for the session only and are not restored after reboot.",
        "Read PDF pages are plain text only. Images are not drawn; a page with both text and an image adds a plain [images not shown] note. There is no page zoom, column reflow, link following or merged document export; pages stay separate and can be copied one page at a time.",
        "Scanned or image-only PDF pages are refused with no extractable text (image-only or scanned page). Encrypted PDFs, interactive form fields and bad files are refused with plain messages. PDF vertical fonts and CJK CMaps are refused. Base-14 font widths are approximate when a PDF has no /Widths. PDF limits: file 8 MiB, decoded stream 8 MiB, page text 256 KiB, 512 pages.",
        "Read session memory holds 8 books or PDFs per path in RAM and is cleared on reboot. The Read PDF page list does not remember a scroll position across close and reopen; it returns to the top of the saved page.",
        "Video plays uncompressed 24-bit RGB AVI only, with no audio, no compressed codecs and no other containers. The confirmed frame budget is 15 fps (66 ms per frame). Video limits: 320x240, 8 MiB, 1200 frames and 1..15 fps; no playlist, volume or resume position. Refused files show plain messages for not an AVI file, unsupported codec, unsupported colour depth, too large, no video stream, bad frame rate, too many frames, cut frame, damaged AVI and video file over 8 MiB.",
        "Lock and power in 0.3.77: the lock screen fits at 125% and 150% with the Forgot password button, countdown, recovery prompt and footer inside 1024x768, and Win+L lock, wrong-password refusal, unlock, Restart with session restore and Shut down were proved at both scales. The real 5-minute idle lock was waited out at 100%: the serial log printed lock idle 306488 ms waited 300,000 ms, screenshots at 19:30:28, 19:30:34 and 19:30:37 showed the desktop still unlocked, and 19:30:39 and 19:30:42 showed the lock screen. After 3 wrong passwords the lock screen waits 30 seconds with the remaining seconds; a recovery code of 12 lowercase hex characters is shown once, stored only as rsalt= and rhash= in /lock.txt, and Forgot password accepts the right code, refuses a wrong code plainly, and sets a new password with a new code. Older 0.3.76 /lock.txt files have no recovery code until changed.",
        "Shortcuts sheet: Settings section 7 Shortcuts is a reference list of 138 shortcuts in 9 groups (147 display rows). The host test 107_shortcuts checks each listed key code against its handler region; not every row was pressed in QEMU. Up/Down, PgUp/PgDn and Home/End scroll the sheet and Esc closes it.",
        "In 0.3.77 the lock and power proofs ran at 125% and 150%; the idle lock, retry wait and recovery code flow ran at 100%, with recovery screen layout also checked at 150%. QEMU with OVMF at 1024x768 is the only proof target; VirtualBox and real hardware were not tested. The retry wait is RAM-only and not saved across reboot. No Wi-Fi and no wireless adapter driver; no accounts, cloud sync or legacy BIOS boot.",
        "Interrupted-update recovery at boot is new in the 0.3.78 loader. A disk installed from 0.3.78 has that loader. A disk updated from 0.3.77 uses the old 0.3.77 loader for that update (0.3.77 updates only the kernel and hash); 0.3.78 stages the new loader for later updates. The QEMU interrupted-update proof used a 0.3.77 disk with the 0.3.78 loader in place. VirtualBox and real hardware were not tested for 0.3.78."
      ]
    }
  ]
};
