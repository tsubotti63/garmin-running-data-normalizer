# GUI Guide

> **This guide is for v2.4.0.** v1.7.1 and earlier releases do not have the
> GUI; the releases after v1.7.1 have it. [What you need](#what-you-need) says
> how to install v2.4.0. If you keep
> using v1.7.1 or an earlier release, use the command line as described in
> [Getting Started from Garmin Export](getting_started_from_garmin_export.md).

[日本語](gui_guide.ja.md)

The GUI normalizes a Garmin Account Data Export from a page in your web
browser. By default it keeps each Export as a Snapshot and normalizes the
Snapshots together, so that the output also holds what earlier Exports held;
it can also normalize one Export alone. It uses the same processing as the
command line: for the same input and options, it writes the same output.
The output is one folder: files that hold the Activities, Gear, Personal
Records, FIT Sessions and Laps, and daily records of the Export in fixed
forms, the records of its checks and sources, and context for analysis that
people and AI tools can read ([Box 3: Output](#box-3-output)).
Everything stays on your computer.

## How it goes

A first normalization takes these four steps. The sections that the links
lead to give each step in full.

1. [Request the Export](#what-you-need): request it from Garmin, and download
   its ZIP file once Garmin has it ready.
2. [Install this app](#install-python-and-this-app): install Python if
   needed, and paste one line into a terminal. The line installs this app,
   makes an icon that starts the GUI, and opens the GUI.
3. [Normalize in the four boxes](#normalize-for-the-first-time): choose the
   ZIP file in box 1, set boxes 2 and 3, and press **Run normalization** in
   box 4.
4. [Look on the view page](#the-view-page-from-210): **View this output** in
   box 4 opens it in another tab.

![The normalization page after a run: boxes 1 to 4 are all green, and box 4 shows Normalized and Next (synthetic data made for the example)](assets/gui-guide/normalized-page.en.png)

Adding a new Export later, and the other cases, are in
[Ways to use it](#ways-to-use-it).

## What you need

- A Garmin Account Data Export: the ZIP file downloaded from Garmin, or the
  folder extracted from it. Request a complete Account Data Export on Garmin's
  official [Data Management page](https://www.garmin.com/account/datamanagement/):
  Garmin prepares the download later, so follow the instructions that Garmin
  shows then, and keep its notification until you have downloaded the
  archive. This app does not sign in to Garmin or request the Export for you.
  **How to use** in the help panel of the GUI says how to get one too; see
  also steps 1 and 2 of
  [Getting Started from Garmin Export](getting_started_from_garmin_export.md).
  Garmin may take some time after your request before you can download the
  Export, so request it early. You may also install this app first and read
  **How to use** before you request it.
- Python 3.11 or later, and this app, v2.4.0, which the steps below
  install. Nothing else needs to be installed for the GUI.
- A web browser on the same computer, in a window of a desktop or laptop
  computer. The page is not made for phones or tablets.
- Free space for the Snapshot Store, which keeps a copy of the files of each
  Export (a file that an earlier Export had is kept once), and for a new
  output folder. You choose where the Snapshot Store is in
  [Box 2](#box-2-snapshots), the second of the four boxes of the page of the
  GUI.

### Install Python and this app

In this guide, the terminal is the window of PowerShell on Windows, whose
lines start with PS, and the Terminal on macOS. Paste the commands of this
guide there: the Command Prompt of Windows does not take them. On macOS, the
Terminal is in **Utilities** in **Applications** of the Finder (typing
`Terminal` in Spotlight opens it too). On Windows, type `PowerShell` in the
Start menu, and open **Windows PowerShell**.

1. See whether Python 3.11 or later is installed: run `python3 --version` in
   the Terminal on macOS, or `py --version` in PowerShell on Windows. When the
   number after "3." is 11 or more, as in "Python 3.11.9" or "Python 3.14.0",
   you can use it: go on to step 4. When it is 10 or less, as in
   "Python 3.9.6" or "Python 3.10.12", it is too old: go on to step 2. When
   the command is not found (on Windows, the line says that it is not
   recognized), Python is not installed: go on to step 2 too. When macOS
   opens a window that asks whether to install the developer tools as you
   check (the terminal shows a line that starts with `xcode-select`), Python
   is not installed either: do not choose **Install** in that window, choose
   the button that closes it without doing anything, and go on to step 2. The
   Python that those tools bring, such as 3.9, can be too old for this app.
   When you installed them already, see the version again
   with `python3 --version` once they are installed.
2. Install Python from the page of
   [python.org](https://www.python.org/downloads/):
   - macOS: use the **Download Python** button, and open the downloaded file.
     When the installation is complete, double-click
     **Install Certificates.command** in the window of the folder of Python to
     complete it, as [python.org describes](https://docs.python.org/3/using/mac.html): it installs the
     certificates that Python uses for secure connections. It opens a window
     of the Terminal, which shows lines in English and stops when it is done:
     you may close that window then. When the window of the folder is
     closed, the file is in the folder named like **Python 3.14** in
     **Applications** of the Finder.
   - Windows: use **Download Python install manager**, open the downloaded
     file, and choose **Install**: the Python install manager is the app of
     python.org that installs Python on Windows, and it brings the commands
     `py` and `pymanager` of these steps; before it, `py` was the command of
     the Python Launcher that came with Python. This app is not checked with
     Python installed from the Microsoft Store; when such a Python is installed
     already, or you do not know whether it is, you may still install the
     install manager and go on (when
     `py --version` shows 3.11 or later in step 3, go on to step 4). Then, as
     step 1 showed:
     - When no Python is installed yet, as when step 1 said that `py` is not
       recognized: open a new PowerShell window, and run `py --version`.
       Starting Python with `py`, as `py --version` does, installs the latest
       Python by itself. On the way, you may be asked in English whether to
       add a folder to `PATH`, the list of folders where commands are looked
       for: type `y` or `n`, and press Enter. The line of step 4 uses `py`,
       so either answer works.
     - When an older Python is installed already, `py` starts that one, as
       when step 1 showed 3.10 or earlier: then run
       `pymanager install default` in PowerShell, which installs the latest
       Python. Then open a new PowerShell window and run `py --version` again.
       When it still shows the older Python, it is usually because the Python
       Launcher that came with the older Python takes the `py` command: uninstall
       the Python Launcher in **Installed apps**, as
       [python.org describes](https://docs.python.org/3/using/windows.html),
       open a new PowerShell window, and check again. **Installed apps** is
       under **Apps** in the Settings of Windows (**Apps & features** on
       Windows 10). Keep the Python install manager and Python 3.11 and later.
       When it still shows the older Python, uninstall Python 3.10 and
       earlier too, and check again. Other apps may use the older Python:
       when you do not know whether you may uninstall it, leave it installed,
       and tell us
       ([Tell us when the GUI does not open](#tell-us-when-the-gui-does-not-open)).
3. Open the terminal again (on Windows, open a new PowerShell window), and
   see the version again with `python3 --version` (on Windows,
   `py --version`). When it is 3.11 or later, go on to step 4. When it is
   still old, or the command is not found, close every window of the
   terminal (on macOS, quit the Terminal with **Terminal** > **Quit Terminal**
   in its menu), open it again, and see the version again. When it is still
   old on Windows, go on with the item above for an older Python that is
   installed already, from what you have not done yet: its steps are
   `pymanager install default`, uninstalling the Python Launcher, and
   uninstalling Python 3.10 and earlier, in this order, and **Installed apps**
   shows whether something is still installed. When you have done it
   all, when the command is still not found, or when it is still old on
   macOS, tell us
   ([Tell us when the GUI does not open](#tell-us-when-the-gui-does-not-open)).
4. Run the line below. It makes the virtual environment `garmin-normalizer`
   in your home folder (the place of the Python for this app; moving it to
   the Trash leaves the Snapshot Store, the outputs, and the remembered
   settings as they are), installs v2.4.0 in it, makes the icon that starts the
   GUI (on the desktop on macOS, and on the desktop and in the Start menu on
   Windows; [Start the GUI from an icon](#start-the-gui-from-an-icon)), and
   opens the GUI. Each part runs only after the one before it has succeeded.
   When the line makes the icon, macOS may ask whether the Terminal may use the
   desktop; choose **Allow**. Keep the terminal window open while you use the
   GUI. The line is long: copy it with the copy button at the top right of its
   box (it shows when you read this guide on GitHub; elsewhere, select the
   line and copy it), and paste it in the terminal: press Command-V in the
   Terminal of macOS; in the window of PowerShell, press Ctrl+V, or
   right-click with nothing selected (a right-click with a selection copies
   it).

   macOS:

   ```bash
   python3 -m venv ~/garmin-normalizer && ~/garmin-normalizer/bin/python -m pip install garmin-running-data-normalizer==2.4.0 && ~/garmin-normalizer/bin/python -m garmin_running_data_normalizer gui --create-shortcut
   ```

   Windows PowerShell, in any version (version 5.1 has no `&&`, so that the
   parts are joined with `if ($?)`, one inside the other):

   ```powershell
   py -m venv "$HOME\garmin-normalizer"; if ($?) { & "$HOME\garmin-normalizer\Scripts\python.exe" -m pip install garmin-running-data-normalizer==2.4.0; if ($?) { & "$HOME\garmin-normalizer\Scripts\python.exe" -m garmin_running_data_normalizer gui --create-shortcut } }
   ```

   - When the line succeeds, the terminal shows three lines at its end, and
     the GUI opens in your browser: "GUI address (it contains the launch key;
     do not share it):", the address, and "Stop with Ctrl+C or the Quit button
     on the page.". The terminal then seems to stand still, because the GUI is
     running; that is as it should be. On the way, pip may say that a new
     release of pip is available; you need not mind it. When no browser
     opens, copy the address on the second line and paste it into the address
     bar of your browser ([Go back to the GUI that is open](#go-back-to-the-gui-that-is-open)).
     In the Terminal of macOS, select the address and press Command-C; in the
     window of PowerShell, select it and right-click. `Ctrl+C` in either
     window can stop the GUI, and when it does, a normalization that runs is
     canceled too.
   - When the line stops on the way, with a line of an error, no page, and the
     prompt for the next command, see
     [When the line stops on the way](#when-the-line-stops-on-the-way), set it
     right, and then run the same line again. When you ran the line with an
     old Python, or when it stops at the same place again, first move the
     folder `garmin-normalizer` that it made in your home folder to the Trash
     (the Recycle Bin on Windows), and then run it again. When there is no such
     folder, there is nothing to move (a line run before Python was installed
     has mostly made none). How to
     open your home folder follows these steps. After `ERROR [SHORTCUT_`, you
     need not move the folder.
   - To update to a new version, see
     [Update to a new version](#update-to-a-new-version).

On Linux, which has no icon, run the line for macOS, and leave out
`--create-shortcut` (install Python 3.11 or later in the way of your Linux;
nobody has checked the GUI on Linux by using it). When you no longer use this app,
see [Remove this app](#remove-this-app).

To open your home folder on macOS, choose **Go** > **Home** in the menu of
the Finder. On Windows, type `%USERPROFILE%` in the address bar of File
Explorer and press Enter. **Home** on the left of File Explorer in Windows
11 is not this folder.

### When the line stops on the way

A line that stopped shows a line of an error, opens no page, and gives the
prompt for the next command back: on macOS, a line that ends with %; on
Windows, a line that starts with PS. When the line succeeded and the GUI runs,
the terminal shows its last three lines and seems to stand still, but it has
not stopped. Here are the usual lines, and what to do: look for the words of
the left column in the lines that it showed.

| A line that says | The usual reason | What to do |
|---|---|---|
| `command not found` (macOS), or `is not recognized` (Windows) | Python is not installed, or the terminal was not opened again after you installed it. | When you have not installed Python, install it from python.org, and open the terminal again. When you have, just open the terminal again. There is nothing to move to the Trash (the Recycle Bin on Windows). |
| `'&&'` and `is not a valid statement separator` (Windows) | The line for macOS was pasted in Windows PowerShell 5.1, which has no `&&`. PowerShell ran no part of it, and nothing changed. | Run the line for Windows PowerShell in [Install Python and this app](#install-python-and-this-app) instead. There is nothing to move to the Recycle Bin. |
| `xcode-select` (macOS) | Python is not installed, and macOS asks whether to install the developer tools. | Do not choose **Install** in that window: choose the button that closes it without doing anything, install Python from python.org, and open the Terminal again. There is nothing to move to the Trash. |
| `Requires-Python` | Python is too old (3.10 or earlier). | Install Python 3.11 or later, open the terminal again, move the folder `garmin-normalizer` in your home folder to the Trash (the Recycle Bin on Windows), and run the line again. On Windows, when an older Python is installed already, follow its steps in [Install Python and this app](#install-python-and-this-app) until `py --version` shows 3.11 or later. |
| `Retrying` and `connection` | The computer cannot reach the internet, or the network of your company stops it. | Check the connection; on a computer of your company, check its rules too. |
| `No matching distribution found`, without `Requires-Python` and `Retrying` | Python is too old (an old pip does not show the line of `Requires-Python`), or this version is not found. | Run `python3 --version` (on Windows, `py --version`). When it is 3.10 or earlier, do as for `Requires-Python` above. When it is 3.11 or later, copy the line of the guide, paste it, and run it again. |
| A line that starts with `ERROR [SHORTCUT_` | The icon could not be made; this app is installed. | Do what [When the icon could not be made](#when-the-icon-could-not-be-made) says for the code, or start the GUI without the icon with the command for macOS or Windows in [Start the GUI](#start-the-gui), which runs the Python of the virtual environment: `~/garmin-normalizer/bin/python -m garmin_running_data_normalizer gui` on macOS, or `& "$HOME\garmin-normalizer\Scripts\python.exe" -m garmin_running_data_normalizer gui` on Windows. |

After you set it right, run the same line again. When it stops at the same
place again, move the folder `garmin-normalizer` in your home folder to the
Trash (the Recycle Bin on Windows) first, and then run it again; after
`ERROR [SHORTCUT_`, you need not. When the line is not in the table, or it
still stops, tell us as
[Tell us when the GUI does not open](#tell-us-when-the-gui-does-not-open) says.

### Tell us when the GUI does not open

When the GUI does not open, or a step above asks you to tell us, tell us
with the Bug report form: choose **New issue** in
[Issues](https://github.com/tsubotti63/garmin-running-data-normalizer/issues)
of the page of this app on GitHub, and then **Bug report**. You need an
account of GitHub, which you can make for free; GitHub is the only place
to tell us. The fields of the form are in English, and you may write in
English or in Japanese.
[Report a problem on GitHub](#report-a-problem-on-github) also says how to
fill in the form. When the GUI does not open, so that you cannot use
**Report on GitHub…** on its page, fill in the fields in this way:

- **Problem**: what happened.
- **Guide or command**: the part of this guide, such as step 4 of
  [Install Python and this app](#install-python-and-this-app).
- **Operating system**: the system and its version, such as Windows 11; on
  macOS, **About This Mac** in the Apple menu shows it.
- **Shell**: the Terminal (zsh) on macOS, or PowerShell on Windows.
- **Python version**: the line that `python3 --version` (on Windows,
  `py --version`) shows.
- **Package version**: the line that `--version` shows
  ([Update to a new version](#update-to-a-new-version)); when the line
  stopped before this app was installed, the version that you were
  installing, 2.4.0.
- **Sanitized reproduction**: the line that you ran. The line of this
  guide holds no name, so you may paste it as it is.
- **Exit code**: the number that the command that stopped returned (its exit
  code); on macOS, `echo $?` right after it stopped shows it. Write that you
  do not know it, when you do not.
- **Does the tracked synthetic fixture reproduce the problem?**: choose
  **Not tested**.
- **Public-safe logs**: the line of the error and a few lines before it.
  When no line of an error showed, as when you do not know whether you may
  uninstall an older Python, paste what `python3 --version` or `py --version`
  showed, and write what you did.
- **Privacy confirmation**: tick the four checks once you have written
  other words in place of names.

Paste lines as text, and do not attach a picture of the screen. Before you
paste them, write other words in place of names:

- Your user name shows in paths, right after `/Users` on macOS or
  `C:\Users` on Windows, and in the prompt, such as before `@` on macOS:
  write `USER` in its place.
- The name of your computer shows after `@` in the prompt of macOS: write
  `COMPUTER` in its place.
- The names of other folders, such as the folder of OneDrive of your
  company, may hold names too: write `FOLDER` in their place.

Do not paste the address of the GUI either: it holds the key of the launch.

### Update to a new version

The page shows the version of this app at its bottom, for example
Version 2.4.0, and this command shows it in a new window of the terminal,
not the one where the GUI runs:

macOS:

```bash
~/garmin-normalizer/bin/python -m garmin_running_data_normalizer --version
```

Windows PowerShell:

```powershell
& "$HOME\garmin-normalizer\Scripts\python.exe" -m garmin_running_data_normalizer --version
```

This app does not tell you when a new version comes out: look at the page of
this app on GitHub (https://github.com/tsubotti63/garmin-running-data-normalizer)
from time to time. Near the top of the README, which the page shows below the
list of files, **Current stable release** names the latest version, and the
[Releases](https://github.com/tsubotti63/garmin-running-data-normalizer/releases) page lists every release, with the
latest one marked **Latest**. When it is newer than the version that you
have:

1. On macOS as on Windows, stop the GUI first: choose **Quit** at the bottom
   of the page ([Stop the GUI](#stop-the-gui)). When the icon started it,
   close the terminal window that the icon opened too (on Windows, it closes
   by itself).
   When more than one GUI is open, stop them all (each GUI has its own
   terminal window, the one that showed its address).
2. Open the guide of the new version, and run the line of the guide of that
   version in the same way. The link to the GUI Guide in the README on the
   page of this app on GitHub
   (https://github.com/tsubotti63/garmin-running-data-normalizer) opens that
   guide. The line installs the new version into the same virtual
   environment `garmin-normalizer`, and makes the icon again.
3. The Snapshot Store, the outputs, and the settings that the GUI remembers
   are outside the virtual environment, and stay as they are.

To go back to an earlier version, run the line of the guide of that version
too, after you stop the GUI as in step 1 (the guide of 2.1.0 is
[gui_guide.md of v2.1.0](https://github.com/tsubotti63/garmin-running-data-normalizer/blob/v2.1.0/docs/gui_guide.md)).
When you go back from 2.4.0 to 2.3.0, 2.3.0 uses the settings and the marks
that 2.4.0 remembered, as both versions keep them in the same form; only the
language and the item **Sleep need**, which 2.3.0 does not have, are left
out, and 2.3.0 drops them when it saves the settings. The item is left out of
the items shown and of your layouts, and a layout of yours that has only that
item is left out whole.
When you go back from 2.3.0 to 2.2.1, 2.2.1 uses the settings and the marks
that 2.3.0 remembered, as both versions keep them in the same form; only a
span of 2 or 4 weeks before a race day, which 2.2.1 does not have, is
forgotten, and the span opens with 16 weeks.
When you go back from 2.2.1 to 2.2.0, 2.2.0 uses the settings and the marks
that 2.2.1 remembered as they are, as both versions keep them in the same
form; what follows of 2.2.0 holds for 2.2.1, 2.3.0, and 2.4.0 too.
When you go back from 2.2.0 to an earlier version, such as 2.1.0, it does not
use the settings that 2.2.0 remembered, and starts as a first launch. It does
not write over their file, so it does not remember what you choose while you
use it; back in 2.2.0, what 2.2.0 remembered is used as before. But
**Forget the remembered settings…** of the earlier version removes that file,
so that it forgets what 2.2.0 remembered too, such as the timezone of Box 3
and what the view page remembered. The file of the marks of the view page,
`gui-marks.json`, stays in the folder of the settings:
**Forget the remembered settings…** of 2.2.0 removes it, and to remove this
app without going back to 2.2.0, move that folder to the Trash (the Recycle
Bin on Windows) as [Remove this app](#remove-this-app) says
([Later launches](#later-launches) says where the folder is).

When you run the line while the GUI is open, the earlier GUI keeps running,
and one more GUI opens. On Windows, a line in English that starts with
"Unable to copy" also shows on the way: it says that the Python in use could
not be copied again, and the line goes on. The page of the earlier GUI stays
at the earlier version, but a run that you start there runs with the new
version, so that the versions are mixed. When this happens, stop every GUI
that is open, and then run the same line again.

## Ways to use it

The steps of thirteen common cases. The sections that the links lead to give
the details of each box. A Snapshot is a copy of one Export, which this app
keeps in a Snapshot Store, so that the Exports that you import are normalized
together ([Box 2](#box-2-snapshots)). The steps of the view page are those
without conditions: where [conditions](#conditions-from-220) set before
remain, **Clear the conditions** in the line under the filters clears them.

### Normalize for the first time

When: you downloaded the Export ZIP file from Garmin, and use this app for the
first time.

1. [Start the GUI](#start-the-gui). Right after you install this app, the
   line that installed it has opened the GUI already.
2. In box 1, press **Choose ZIP file…**, and choose the ZIP file that you
   downloaded, without extracting it. When the browser extracted it already,
   choose that folder with **Choose extracted folder…**. Box 1 turns green
   once the check is done.
3. In box 2, press **Use these settings**. In box 3, check
   **Timezone for local dates and times** (`Asia/Tokyo` by default), and
   press **Use these settings**.
4. In box 4, press **Run normalization**. When it says **Normalized**,
   **View this output** under **Next** opens the view page, and
   **Open START_HERE.md** opens the file that explains the output.

![Next in box 4: the buttons Show the output folder, Open START_HERE.md, View this output, and Use the normalized data with AI (synthetic data made for the example)](assets/gui-guide/next-steps.en.png)

More: [Box 1](#box-1-this-export), [Box 2](#box-2-snapshots), [Box 3](#box-3-output), [Box 4](#box-4-normalize)

### Add a new Export (later launches)

When: some months later, you downloaded a new Export.

1. [Start the GUI](#start-the-gui). Boxes 2 and 3 show the Snapshot Store and
   the folder for the output of the last time.
2. In box 1, choose the new ZIP file. Once it is checked, boxes 2 and 3 are
   set by themselves when the remembered places are found
   ([Later launches](#later-launches)). Set a box that waits with
   **Use these settings**.
3. The timezone of the last run that made an output is remembered (from
   2.2.0): check it in the summary of box 3. To change it, choose another in box 3, and press
   **Use these settings** there.
4. In box 4, press **Run normalization**. A new folder holds an output that
   includes what earlier Exports held. The outputs before stay as they are.

![The normalization page at a later launch: box 2 shows the Snapshot imported before, and box 3 the folder for the output of the last time (synthetic data made for the example)](assets/gui-guide/second-launch.en.png)

More: [Later launches](#later-launches), [Box 2](#box-2-snapshots)

### Try a normalization without importing

When: you want to try this Export alone, without importing it into the
Snapshots.

1. [Start the GUI](#start-the-gui), and choose the Export in box 1.
2. Under **How to normalize** in box 2, choose
   **Normalize this export only (no import)**, and press
   **Use these settings**. The Snapshot Store is not used.
3. In box 3, press **Use these settings**, and in box 4,
   **Run normalization**.

The way to normalize is not remembered: at the next launch, box 2 is back to
importing.

More: [Box 2](#box-2-snapshots)

### Normalize again after an update

When: you update this app to a new version. The view page opens only the
outputs made by the version in use, even after a small update, so the earlier
outputs do not open there. They stay as they are.

1. [Update to the new version](#update-to-a-new-version), and then
   [start the GUI](#start-the-gui).
2. If you imported your Exports into the Snapshots, press
   **Normalize the existing Snapshots again** at the bottom of box 1, without
   choosing an Export. If you did not, choose the original Export in box 1,
   and choose **Normalize this export only (no import)** in box 2 again: the
   way to normalize is not remembered.
3. Set boxes 2 and 3 with **Use these settings** if they wait.
4. In box 4, press **Run normalization**. A new folder holds the output of
   the new version, which **View this output** opens.

More: [Box 1](#box-1-this-export), [Open the view page](#open-the-view-page)

### See the past year by month on the view page

When: you want to see the distance or the resting heart rate of the past year,
by month.

1. [Open the view page](#open-the-view-page).
2. Press **1 year** under **Period**, and **Month** under **Group by**, at the
   top. They apply to every panel.
3. To see the year before, press ‹ next to the period.

![The view page with the period 1 year and the grouping Month: the panels of distance, resting heart rate, and VO2 Max, and the cards of the layouts above the item shelf (synthetic data made for the example)](assets/gui-guide/view-last-year.en.png)

More: [Period, grouping, and activity types](#period-grouping-and-activity-types)

### Compare May of every year

When: you want to compare the distance of May, year by year.

1. [Open the view page](#open-the-view-page).
2. Press **Compare years** in the heading of the Distance panel.
3. Choose **One row per year** in **Show as**, and **May** in **Month**. The
   Mays of the years are in rows, a row a year.
4. For the numbers, press **Show as a table**.

![Compare years with May chosen in Month: four rows from 2026 to 2023, each with the distance of the days of May as bars and the total of May in its heading (synthetic data made for the example)](assets/gui-guide/view-compare-may.en.png)

More: [Compare years](#compare-years-from-220)

### Compare the 16 weeks before races

When: you want to compare the distance of the 16 weeks before some races,
race by race.

1. [Open the view page](#open-the-view-page).
2. With **Marks…** above the panels, add two race marks or more (for example,
   the kind **Race**, the name "Spring marathon", and the date 2026-03-15).
3. Press **Compare years** in the heading of the Distance panel, and then
   **race day** in the title of the bar.
4. Choose **One row per race** in **Show as**, and **From 16 weeks before to
   the race day** in **Span** (the way to show and the span are remembered
   from before). The newest races, up to four, are in rows.
5. (From 2.3.0) To see the days before the races, press **Day** in **Group by**
   at the top. For the last weeks in large, choose **From 2 weeks before to the
   race day** or **From 4 weeks before to the race day** in **Span**.
6. For the numbers, press **Show as a table**.

More: [Compare by race day](#compare-by-race-day), [Marks](#marks-from-220)

### See how often you ran each distance in the last year

When: you want to see how many times you ran each distance in the past
year.

1. [Open the view page](#open-the-view-page).
2. Press **1 year** in **Period** above. Keep **Activity types counted** to
   running types (at first, every running type in the output).
3. Choose **Distribution** in **Other views** above the panels, and
   **Distance** in the list of its title (the distance comes first): a bar for
   each range of 1 km, as high as the activities in it.
4. Press a bar to read its range and its activities at the top right. For the
   numbers, press **Show as a table**.

More: [Distribution](#distribution), [Other views](#other-views-from-220)

### Compare the last year with the year before

When: you want to compare the distance, the average pace, and so on of the
last year with the year before.

1. [Open the view page](#open-the-view-page).
2. Press **1 year** in **Period** above.
3. Press **Summary…** above the panels: for each item of the panels, **The
   last year**, **The year before**, and **Difference**.
4. Check the days of the two periods compared in the line under the title. A
   difference is the value now minus the value before; a period that the
   output cuts (*) has none.
5. ‹ and › make the period a range: the columns then say **This period** and
   **The 365 days before** (366 for a year with 29 February).

More: [Summary](#summary-from-220)

### Count only the tempo runs, by name

When: you want the distance and the average pace of only the training that you
named "Tempo".

1. [Open the view page](#open-the-view-page). Where the line of the conditions
   shows under the filters, clear them with **Clear the conditions**.
2. Press **Conditions…** in the heading row of **Activity types counted**.
3. Type "Tempo" in **Words in the name**, and press Enter.
4. The line under the filters says how many met the conditions, such as
   **Activities counted in the period: 120; meeting the conditions: 28.** (the
   numbers are samples).
5. The distance, the average pace, and the other training and running-form
   panels count the activities that meet the conditions only. **Compare
   years** compares the years with the same conditions too.

More: [Conditions](#conditions-from-220)

### Keep a comparison of years as an image

When: you want to keep the comparison of years as an image file.

1. [Open the view page](#open-the-view-page).
2. Press **Compare years** in the heading of a panel, and choose how it shows
   and the years.
3. Press **Save as image…** in its bar. The window names in one line what it
   saves, and the name of the file.
4. Choose the colors under **Colors**, and press **Save**. (From 2.3.0) For a
   picture to show on a phone, choose **PNG** under **Format** and a size
   under **Size** first.
5. When the bar at the bottom says that the image file was handed to the
   browser, look in your downloads.

More: [Saving as an image](#saving-as-an-image-from-220)

### See the distance of each pair of shoes by month

When: you want to see how far you ran in each pair of shoes, month by month.

1. [Open the view page](#open-the-view-page).
2. In **Other views** above the panels, choose **By shoes**.
3. Choose the period and the activity types (with **All time**, the panels go
   over the whole output).
4. Move the pointer over a panel, or select a panel and use ← and →, to choose
   a month: every panel gives its distance at the top right.
5. For the numbers, press **Show as a table** (a table of the shoes and one by
   month).
6. (From 2.3.0) To see the distance and the average pace of each pair over the
   work laps only (Active, Interval), without the rests, press **Count the
   work laps…**, then **Read**.

More: [By shoes](#by-shoes), [Other views](#other-views-from-220)

### Give the numbers to an AI as a CSV file

When: you want to give the numbers of the view page to a spreadsheet app or an
AI.

1. In a new window of the terminal, not the one where the GUI runs, run the
   line of `series` that
   [Write the same numbers to a CSV file (command line)](#write-the-same-numbers-to-a-csv-file-command-line)
   gives, with your own places. The [conditions](#conditions-from-220) of the
   view page do not apply to the CSV file: its numbers are those without
   conditions.
2. The CSV file holds your personal data. Before you give it, check who gets
   it and what is in it.
3. Give the CSV file with the lines that start with `about`, which the
   terminal shows: they count what the numbers leave out, such as records
   without a value.

To use the output itself with an AI, start from
**Use the normalized data with AI** under **Next** in box 4.
[Box 3](#box-3-output) can also make a summary that can be given to an AI.

More: [Write the same numbers to a CSV file (command line)](#write-the-same-numbers-to-a-csv-file-command-line)

## Start the GUI

When the line in [What you need](#what-you-need) installed this app, it is in
that virtual environment: double-click the icon
([Start the GUI from an icon](#start-the-gui-from-an-icon)), or run this
command with the Python of the virtual environment, as the icon does.

macOS:

```bash
~/garmin-normalizer/bin/python -m garmin_running_data_normalizer gui
```

Windows PowerShell:

```powershell
& "$HOME\garmin-normalizer\Scripts\python.exe" -m garmin_running_data_normalizer gui
```

When you installed this app in another way and the command
`garmin-running-data-normalizer` works, for example in a virtual environment
that you activated, this command also starts the GUI; the line of this guide
alone does not make this command work:

```bash
garmin-running-data-normalizer gui
```

The command prints the GUI's address and opens it in your default browser.
With `--no-browser`, it only prints the address, for you to open.

- The address contains a key for this launch only. Do not share it. A page
  without the key cannot use the GUI; if the page says so, open the address
  shown in the terminal.
- Keep the terminal open while you use the GUI, and use the GUI in one tab of
  the browser.
- At the first launch, the page follows your browser's language. You can
  switch between English and Japanese under **Language (言語)** in the bar at
  the bottom of the page; from 2.4.0 its name shows both languages, after a
  globe, so that it is found on a page of either language (up to 2.3.0,
  **Language**). From 2.4.0 the GUI remembers your choice, and later launches
  open both pages in it; up to 2.3.0, the choice was kept for that browser
  tab only. From 2.4.0, while both pages are open, the language that you
  choose on one of them shows on the other at once, as the appearance does.
- The bar at the bottom of the page, with **Language (言語)** and **Quit**,
  stays at the bottom of the window while you scroll the page.
- In the bar at the bottom, **Appearance** chooses the colors of the page
  ([Appearance](#appearance)), and **Open the view page** opens the view page
  ([The view page (from 2.1.0)](#the-view-page-from-210)).

The page has four boxes, numbered in the order in which you set them:
1 **This export**, 2 **Snapshots**, 3 **Output**, and 4 **Normalize**. The
line **Next:** at the top says what to do now, and the box to work on is
marked **Now**. **Use these settings** sets the second and the third box; in
the box to work on, it is filled blue, as the button to press next. A
box that is set is marked **Set** and says in one line what the run will do
with it. Under the boxes come **Colors**, the meaning of the colors of the
page, and two tables: **Steps**, the steps of a run with the time of each, and
**Results by data family**.

## Start the GUI from an icon

On macOS and Windows, `--create-shortcut` makes an icon that starts the GUI,
and then opens the GUI as the command does without it. The line in
[What you need](#what-you-need) makes the icon in this way too. To make the
icon again, for example after you replaced Python or the virtual
environment, or moved the icon to the Trash, run this command with the Python
of the virtual environment when the line installed this app.

macOS:

```bash
~/garmin-normalizer/bin/python -m garmin_running_data_normalizer gui --create-shortcut
```

Windows PowerShell:

```powershell
& "$HOME\garmin-normalizer\Scripts\python.exe" -m garmin_running_data_normalizer gui --create-shortcut
```

When the command `garmin-running-data-normalizer` works, this command also
makes it:

```bash
garmin-running-data-normalizer gui --create-shortcut
```

- macOS: the file **Garmin Running Data Normalizer.command** on the desktop,
  which shows the picture of this app, a blue tile with GR over DN, and its
  name without ".command". When **Show all filename extensions** is on in
  **Advanced** of the settings of the Finder, the name shows ".command" too;
  the icon works the same.
  Double-click it: the Terminal opens a window, which shows the address, and
  the GUI opens in your default browser. When the command writes the file,
  macOS may ask whether the Terminal may use the desktop: choose **Allow**, or
  the icon is not made. After **Don't Allow**, macOS does not ask again: turn
  on **Desktop Folder** under **Terminal** in **Privacy & Security** >
  **Files & Folders** of System Settings, and then run the command that makes
  the icon again. Later, macOS asks the same for the folders that you choose
  from, such as Downloads, as it does when you start the GUI from the
  Terminal.
- Windows: the shortcut **Garmin Running Data Normalizer** on the desktop and
  in the Start menu, which shows the same picture. When you start the GUI
  from it, its window opens minimized, in the taskbar.
- The tab of the browser shows the same picture.
- When the picture cannot be given to the icon, the command says "The picture
  of the icon could not be set; the icon still starts the GUI." and goes on:
  the icon starts the GUI with the look of a plain file.
- Keep the window that the icon opens open while you use the GUI: closing it
  stops the GUI, as closing the terminal does.
- The icon starts the Python that ran the command. After you update this app
  ([Update to a new version](#update-to-a-new-version)), the icon starts the new
  version. After you replace Python (for
  example 3.13 with 3.14) or the virtual environment, run the command again to
  make the icon again. The icon holds no key: each launch makes its own.
- The command replaces only an icon that this command made. When it cannot
  make the icon, it stops with a line that starts with `ERROR [SHORTCUT_`
  ([When the icon could not be made](#when-the-icon-could-not-be-made)).
- When your desktop is synchronized with iCloud or OneDrive, the icon also
  appears on your other computers, where it may not start, because Python is
  in another place there, and may come without its picture.
- To remove the icon, move it to the Trash (the Recycle Bin on Windows, also
  the one in the Start menu: [Remove this app](#remove-this-app)).
  `pip uninstall` does not remove it.
- Linux has no icon: start the GUI with the command.

### When the icon could not be made

When the command cannot make the icon, it stops with a line that starts
with `ERROR [SHORTCUT_`, and the GUI does not open. This app is installed even
then: the command of the Python of the virtual environment in
[Start the GUI](#start-the-gui), without `--create-shortcut`, opens the GUI. To
make the icon, do what the code of the line asks, and then run the command
above that makes the icon again (the line of this guide makes it too):

- `SHORTCUT_PLACE_TAKEN`: a file that this app did not make has the name of
  the icon, on the desktop (on Windows, on the desktop or in the Start menu,
  whose folder opens when you type `shell:programs` in the address bar of
  File Explorer). The name of the icon is **Garmin Running Data Normalizer**
  (with ".command" on macOS). Rename that file, move it, or move it to the
  Trash when you do not need it.
- `SHORTCUT_NOT_CREATED`: the icon could not be written. On macOS, the
  Terminal may not use the desktop: do as the macOS item above says after
  **Don't Allow**. On Windows, Windows PowerShell, which this app uses to
  make the shortcut, could not make it. When it stops again, tell us
  ([Tell us when the GUI does not open](#tell-us-when-the-gui-does-not-open)).
- `SHORTCUT_NOT_SUPPORTED`: only macOS and Windows have the icon. Start the
  GUI without `--create-shortcut`.

## Go back to the GUI that is open

- Closing the browser tab does not stop the GUI at once, and a normalization
  that runs goes on to its end. To go back, do one of these; when you do not
  know whether a normalization runs, use the address:
  - Copy the address that the terminal shows, and paste it in the address bar
    of your browser: the page shows the normalization that runs, if one runs.
    The address is long: select all of it. When the page says "This page
    cannot use this app.", select all of the address again, and copy it. In
    the Terminal of macOS, select the address and press the command key and
    C; the control key and C stops the GUI, and cancels a normalization that
    runs. In a window of Windows, select the address and right-click to copy
    it; `Ctrl+C` in that window can stop the GUI, and cancel a normalization
    that runs. When the icon started the GUI, the window that the icon opened
    is the terminal (on Windows, it is minimized in the taskbar).
  - When no normalization runs, you may instead double-click the icon again,
    which is easier. A new GUI opens: use its page; it does not show what the
    earlier GUI does, so choose again from box 1. The earlier GUI has no page,
    and stops by itself after 60 minutes when no run is active.
- Once the earlier GUI has stopped, its address no longer opens it: start
  the GUI again with the icon or with the command.
- A bookmark does not open the GUI, and neither does the history of the
  browser: the page takes the key out of its address, and the key changes
  with each launch.
- When you double-click the icon again, or run the command that starts the
  GUI again, one more GUI opens. Use one of them, the one with the
  normalization that runs if one runs. Stop the GUI that you do not use with
  **Quit** on its page (answer its question with **Quit this app**). **Quit**
  on a page stops the GUI of that page only. A
  GUI whose page you closed stops by itself after 60 minutes when no run is
  active. While the earlier GUI still normalizes, the new GUI may say that the
  Snapshot Store has a lock file (`SNAPSHOT_STORE_LOCKED`): do not tick the box
  and press **Remove the lock file** until that normalization has ended. Quit
  the new GUI then, and go back to the earlier one with its address.
- While a page is open, it keeps telling the GUI that it is there, so that the
  GUI does not stop, even when you do nothing. It can stop when the browser
  puts the tab to sleep, as a browser may do with a tab that you do not use,
  or hides its window, as Safari does with Command-H. When no page is open
  for 60 minutes and no run is active, the GUI stops by itself. Closing the terminal window stops it too.
  When the GUI stops, the terminal shows "GUI stopped." (when the icon started
  it on Windows, its window closes by itself).
- When the page says that this app is not responding, the GUI may have
  stopped. Double-click the icon again, or start the GUI again with the same
  command: the page opens at a new address, and you may close the old tab
  ([When something goes wrong](#when-something-goes-wrong)).

## Box 1: This export

1. Choose **Choose ZIP file…** for the ZIP file downloaded from Garmin, or
   **Choose extracted folder…** for the folder that you extracted from it.
   The ZIP file can be used as it is, without extracting it. The system's
   own dialog opens. When the system has no such dialog, a list on the page
   opens instead: it shows folders and ZIP files, but no hidden items or
   links. Press a folder to open it, and press a ZIP file, or
   **Use this folder**, to choose it.
2. The page checks what you chose right away, as the `doctor --input`
   command does. It shows first, in red, what keeps a run from starting;
   then, in yellow, notes that do not, such as files that cannot be read and
   are left out; and then, in green, that the Export can be normalized, with
   the numbers of Activities and FIT files. A large Export can take a while
   to check. Which kinds of data the Export holds is known only after a run:
   **Results by data family** shows them.
3. For an extracted folder, check that the extraction finished, and tick
   **I checked that the ZIP file was extracted completely and that nothing is missing**.
   If the extraction stopped partway, files are missing and the results
   change. A ZIP file needs no such check: the page checks that it is
   complete and not damaged.

You can also paste the full path in **Place of the Garmin export** and choose
**Check the export**; the spaces around a pasted place are left out. Changing
the place clears the check, so check again before you start.

When the folder that you chose holds more than one Export, or the Exports of
more than one account, the page names each one by its place in the folder,
counting the same Export once, with a button to choose each one, and checks
the one that you choose.

When the second box imports into the Snapshots, as it does by default, this
box also asks for two values of the import:

- **Name of the Snapshot**: the date of the download by default, with `-2`,
  `-3`, and so on when the store has that name already. It takes up to 64
  letters, digits, dots, underscores, or hyphens, starting with a letter or a
  digit, and no Japanese.
- **Download time**: filled in from the time of the ZIP file, or for an
  extracted folder from its newest file, which is near the time when the
  Export was made; the line under it says which. It is in the local time of
  this computer, such as `2030-01-01 02:00`. The Snapshots are in the order of
  these times, so change it only when its place among the other Snapshots is
  not the real one.

The page checks both before the run can start. They are for the next import:
once a run has finished, they are hidden until you change something, and
they show again, with the reason, while the name or the time keeps a run from
starting.

When the store holds Snapshots, **Normalize the existing Snapshots again** at
the foot of the box normalizes them again without an Export, for example
with a new version of this app or with other settings of the output. The box
then takes no Export; **Choose an export instead** goes back.

## Box 2: Snapshots

A Snapshot is a copy of one Export, and the Snapshot Store is the folder that
keeps the Snapshots. Every normalization with the Snapshots uses all the
Snapshots in the store together, so that the output includes what earlier
Exports held; none can be left out.

**How to normalize** has two choices:

- **Import into the Snapshots and normalize them together (recommended)**:
  copies this Export into the store, then normalizes it together with the
  existing Snapshots.
- **Normalize this export only (no import)**: normalizes this Export alone,
  without the store. The parts of the store turn gray, and the box says "This
  way does not use the store: only this export is normalized, and it is not
  imported into the Snapshots." This way makes no store.

The third way, normalizing the existing Snapshots again, is chosen in the
first box.

**Snapshot Store** is the folder `snapshots` in `GarminRunningData` in your
home folder by default. At a first launch, the page opens the store there,
or says that there is none yet and that it is created there when you
normalize.

- **Open a store in use…** opens a store that you use already, such as one
  made with the command line, or the store in the folder `snapshots` of the
  folder that you choose.
- **Choose where to create it…** chooses the folder in which a new store is
  made, as its folder `snapshots`, or the chosen folder itself when it is
  named `snapshots`; a store that is there already is opened instead. Nothing
  is made until a run imports an Export into it.
- Once a store is open, **Open another store…** and **Create a new store…** do
  the same, and **Check the Snapshots** checks the store as the
  `snapshot verify` command does.

Each button opens the system's dialog for a folder, or the page's own folder
list without one. A store in a folder that a cloud may copy, such as iCloud
Drive, OneDrive, or the Documents and the Desktop of a Mac, is marked in
yellow.

The list of the Snapshots shows all of them as the run will use them, in the
order of the times of their Exports, with the number of files of each. The
Export that the run will import stands in its place as **To import now**, and
after the run as **Imported now**; the others are **Imported**. If the Export
has the same content as a Snapshot in the store, the import finds that out and
adds no new Snapshot, and the result says which Snapshot it is.

Press **Use these settings** to set the box.

The store holds your personal data. This app never changes the files of an
imported Snapshot, and never deletes them by itself. Keep the store on this
computer, in a place that only you can read, and back it up with Time Machine
or the like: check it with **Check the Snapshots** before you back it up, and
again after you restore it.

When an import stopped before it ended, for example because the computer was
turned off, the store keeps its lock file, `.single-writer.lock`, and the next
import stops with `SNAPSHOT_STORE_LOCKED`. The box says how long ago the lock
file was made: one made less than a minute ago may belong to an import that is
running. If no other normalization or snapshot command is running, in a
terminal or in another tab, tick
**I checked that no other normalization or snapshot command is running** and
press **Remove the lock file**. Only that file is removed, and the Snapshots
stay; press **Run normalization** to import again.

On Windows, keep the place of the store short. Unless long paths are enabled,
Windows limits a whole path to 260 characters, and the files inside the store
add about 190 characters to the path of the store, so that the path of the
store can have about 70 characters at most. The page checks this when you
choose where to create a store and before an import, and stops with
`SNAPSHOT_STORE_PATH_TOO_LONG`, as the command line's `snapshot init` and
`snapshot register` do; for a store that is open already, the box says so in
red when it would import. The default place is usually short enough.

## Box 3: Output

- **Where to create the output**: `GarminRunningData` in your home folder
  by default; if it is not there, it is made when you normalize. Each output
  is a new folder in it. **Choose…** picks another folder, with the system's
  dialog for a folder, or a list of folder names when there is none. Any
  other folder must exist, and this app must be able to write in it; the GUI
  checks this before the run starts. A folder that a cloud may copy is marked
  in yellow, as for the store.
- **Name of the new folder**: proposed as
  `garmin-run-all-YYYYMMDD-HHMM` in local time, with `-2`, `-3`, and so on
  when a folder of that name is there already. Use a name that does not exist
  yet, with up to 200 letters and digits or 66 Japanese characters. It must
  not start with a dot or contain characters such as `/` or `:`. A name that
  you type and that is there already is shown in red before the run starts.
- **Timezone for local dates and times**: `Asia/Tokyo` by default. Type an
  IANA name such as `Europe/London`, or choose one from the list: usually the
  timezone of where you live (in Japan, the default). One
  normalization gives all dates and times in one timezone, so records made
  while travelling are not in the local time of that place, and another
  timezone can move the day of records that span midnight, such as sleep. To
  compare with an earlier output, use the same timezone.
- **Also create a summary that can be given to an AI (dates to the month, distance, time, and so on)**:
  off by default. It is the External-safe Pack of the command line's
  `--external-safe-pack`: one ZIP file, `analysis/external_safe_handoff.zip`
  in the output folder, with a table of one row per activity and six
  columns, the month, the activity type, the sport type, the distance, the
  duration, and the number of laps. **What is in it** lists what is in it and
  what is not. Review it before you share it. After the run, the box names
  the file that the run made, and **Show where it is saved** shows it in its
  folder.

Press **Use these settings** to set the box.

On Windows, keep the location and the name short. Unless long paths are
enabled, Windows limits a whole path to 260 characters, and the files inside
the output add about 40 characters to the path of the output folder. If the
paths would be too long, the GUI says so before the run starts.

The output folder appears only when the run finishes. Until then, Run-All
works in a hidden working folder next to it.

## Box 4: Normalize

**Run normalization** can be pressed once the boxes before it are set; until
then, a line under it names the boxes that are left. Only one run can be
active at a time.

- The box shows the current step and its number, and the elapsed time;
  **Steps** shows the time of each step. While FIT files are read, a bar
  shows how many have been read; files with the same content are read once.
  If nothing changes for 30 seconds, a note says so. Large Exports can take
  a while, and you can keep waiting.
- Keep the terminal open. If you close the tab or the window of the browser,
  the run goes on; open the same address again to see it. While the computer
  sleeps, the run does not progress.
- **Cancel** asks first, in the box: **Cancel the normalization** or
  **Continue**. A run that is cancelled before it finishes creates no output
  folder, and an import that was under way is completed by the next import.
  If the run finished just before the cancellation took effect, the output is
  kept, and the page says so: read `START_HERE.md` before you use it, or
  delete the output folder if you do not need it; it is not deleted
  automatically.
- If a forced stop leaves a hidden working folder (`.<name>.run-all-…`) in the
  output location, the page shows its name. Delete it after checking that no
  run is active.

The headline of the box says how the run ended, with the exit code that the
command line returns for the same result under it; **Meaning** explains the
code.

| Result | Exit code | Meaning |
|---|---|---|
| `PASS` | 0 | **Normalized**: finished without warnings |
| `PASS_WITH_WARNINGS` | 0 | **Normalized**: finished; the output can be used after you review the warnings |
| `PARTIAL_SUCCESS` | 3 | **Normalized with part of the input left out**, such as files that could not be read or rows without a required value; the output can be used |
| Stopped | 2 | **Could not normalize**: no output folder was created; the box with the problem says why and what to do next |

When the run imported, the box also says where the Export came in the order
of the Snapshots, or that the store held the same Export already, so that no
Snapshot was added. A run that stops after its import keeps the import: when
you press **Run normalization** again, the same Export is normalized without
a new Snapshot.

**Results by data family** lists each kind of data with its record count, its
status, and its warnings, then the warnings that belong to no kind, and the
total of the warnings. Yellow rows are warnings. Of the families shown as
**Not in the export**, Gear, Personal records, and FIT files add a warning; the
daily records, such as Sleep, HRV, and VO2 max, are often not in an Export, so
they add none.

**Output check** runs by itself after the run, under **Steps**, with the same
checks as the `validate-handoff` and `doctor --run-output` commands. It
shows:

- the handoff check, with the number of datasets and links between datasets;
- whether the output can be used, and the next step;
- the warnings of the run: their total, and each warning with the data that
  it concerns, its count, and its code.

Under **Next**, **Show the output folder** shows the folder in Finder on
macOS, in File Explorer on Windows, and with the file manager that
`xdg-open` chooses on Linux. **Open START_HERE.md** opens the file with the
default application for `.md` files. Start with `START_HERE.md`; it explains
the output, what was left out, and the warnings.
**Use the normalized data with AI** opens the part of the help panel about
using the output with an AI. **View this output** opens the output in the
view page, in the next tab ([The view page (from 2.1.0)](#the-view-page-from-210)).

Where the run can be compared with the output before (normalized the same way,
by the same version, with the same timezone; see [Later
launches](#later-launches)), a line under the lines of the result gives the
numbers of the records that changed since the output before (from 2.3.0): the
activities new, with values changed, with shoes changed, and in the output
before only, and the pairs of shoes new, changed, and in the output before
only. Where a record changed, **Compare on the view page** opens **Compare
with the output before** on the view page ([Compare with the output
before](#compare-with-the-output-before-from-230)). To count them, the
normalization page also reads the values of the activities of the two outputs
(it only reads them, and writes nothing).

After a run, the page proposes a new name for the next one, and a line under
**Run normalization** says what pressing it again does: "Pressing it again
normalizes again, with the name in the name field; the output that this run
made stays as it is." The name field is **Name of the new folder** in the
third box. Press it again when you have changed a setting, such as the
timezone; with the same input and settings, it only makes another output
with the same content. When the run imported, the line adds "The same export
is not imported twice.": this Export stays in the store once, and the next
normalization uses it too.

## The view page (from 2.1.0)

The view page shows the numbers of a normalized output as charts on one time
axis. It opens in the tab next to the normalization page. The chart of one item
is called a panel, and the panels stand one under the other. The page shows
only outputs that this version of the app made, and sends no numbers anywhere.
It does not tell how the items that it shows relate (which one causes another),
or what to do: it is a page to look at with your own eyes.

![The view page, with three panels (distance, resting heart rate, and VO2 Max) and the overview under them, and the cards of the layouts above the item shelf (synthetic data made for the example)](assets/gui-guide/view-page.en.png)

### Open the view page

- After a normalization, **View this output** under **Next** in the fourth box
  opens that output in the next tab. When the view page is open already, its
  tab comes to the front, and it shows this output instead.
- **Open the view page** in the bar at the bottom of the normalization page
  opens it too. Then:
  1. The view page opens, with no output open yet.
  2. Where the panels will be, a button offers the latest output: the output
     normalized in this launch or, without one, the newest one in the list of
     earlier outputs. It is **Open with the items shown last time** when items
     were shown before, and **Open the latest output** otherwise. It shows
     next to **Output to view** at the top as well.
  3. Press it to open that output. When there is no output yet, the page shows
     **Go to the normalization page** instead: normalize first.
- The first time, the page shows three panels: distance, resting heart rate,
  and VO2 Max (an item without data is left out). The view page only reads an
  output (from 2.3.0, also FIT files in the Snapshot Store, when the laps of an
  activity are shown or the work laps of the shoes are counted), and never
  changes it.
- **Go to the normalization page** at the top of the view page goes back to
  the tab of the normalization page. When either page is open already, its tab
  comes to the front, and no new tab opens.
- Choose the output in **Output to view** at the top: it lists the outputs of
  this launch and the earlier outputs. For another one,
  **Choose another output…** opens a window to choose a folder: choose the
  folder of the normalized output itself (the folder that
  **Name of the new folder** in the third box names), not the folder that holds
  it, such as `GarminRunningData`, which a red box says cannot be opened.
- An output that another version of this app made cannot be opened, although
  the list may show it: a red box says why, and what to do. Normalize the
  Export again with this version, and open the new output.
  **Normalize again on the normalization page** in the red box goes to the
  normalization page. An output that imported the Export into the Snapshots
  is normalized again with **Normalize the existing Snapshots again** in the
  first box; for an output normalized without Snapshots, normalize the original
  Export again. After you update to a new version, the numbers of an earlier
  version's output can be seen once its Export is normalized again.

### Period, grouping, and activity types

**Period** and **Group by** at the top apply to every panel.
**Activity types counted** applies to the training and running-form items, not
to the Body (daily) items or the Garmin estimates. At first, the period is
**All time**, and the grouping **Auto**; from 2.2.0, those chosen last stay for
the next time ([What is remembered for the next time](#what-is-remembered-for-the-next-time)).

- Period: **All time**, **Last 10 years**, **5 years**, **3 years**,
  **1 year**, and **Custom range…**. The last 10, 5, 3, or 1 years end on the
  last day of the output, not today. The last day of the output is the last day
  with an activity or a daily record, which is not always the day of the last
  activity. Records dated after today are left out (the panel counts them in
  **About this panel**), so that it is never after today.
- **Custom range…** takes the first and the last day, in **From** and **To**,
  which offer the days of the output. A range that overlaps them in part keeps
  the days chosen, and the values and the charts count only the days of the
  output in it. Next to the period, ‹ (**Previous period of the same length**)
  and › (**Next period of the same length**) move any period back or forward,
  keeping its length; the period moved becomes a custom range. They cannot be
  pressed at the first or the last day of the output.
- Group by: **Auto**, **Day**, **Week**, **Month**, and **Year**. The time that
  one bar or point of a chart stands for is called a step here; weeks start on
  Monday. **Auto** groups by month when the period is longer than three years,
  by week when it is longer than one year, and by day otherwise, and shows the
  step in use, as "Auto (Month)". The last 3 years are exactly three years,
  and the last year exactly one year, so that:

| Period | The step of **Auto** |
|---|---|
| **Last 10 years** and **5 years** | Month |
| **3 years** | Week |
| **1 year** | Day |
| **All time** and **Custom range…** | By the length of the period (the rule above) |

To see the last three years by month, press **Month**. At the start and the end
of the period, a step with fewer days is marked "(partial)" and drawn lighter
(for example, the month of the last day of the output).

- Activity types counted: at first, every running type in the output (such as
  running, trail running, treadmill running, and track running). Press the
  field of **Activity types counted** to open the list of the types in the
  output, and tick a type to add it, or untick it to leave it out. The types
  change the training and running-form panels, and the bars of the item shelf.

### Conditions (from 2.2.0)

Conditions choose the activities of the training and running-form items by the
words of their names, a distance, and a duration (for example, only the runs
with "Tempo" in their names). The training and running-form items are those
of the groups **Training (per activity)** and **Running form (FIT)** of the
item shelf; the daily items and the estimates are those of **Body (daily)**
and **Garmin estimates**.

- **Conditions…** at the right of the heading of **Activity types counted**
  opens a window of conditions. With conditions, the button says **Conditions:
  2** and so on: how many of the name, the distance, and the duration were
  given (a least and a most count as one). It cannot be pressed before an
  output is open.
- The window has **Words in the name**, **Distance** (**km or more** and **km
  or less**), and **Duration** (**min or more** and **min or less**). One of
  them is enough.
  - The name: an activity whose name has one of the words. The note of the
    window says **Separate words with a comma to take a name that has any of
    them. Case, and full and half width, do not matter.** (、 separates them
    too). An activity without a name does not meet it. The words can be up to
    60 characters in all, commas included, and 10 words (a word given twice
    counts once).
  - The distance and the duration: a value just on a bound meets it. They are
    compared as the output writes them, never as the panels or the tables
    round them. The distance can have up to three decimals (1 m) and be up to
    1000 km; the duration takes whole minutes, up to 6000. The note of the
    window says **The duration is the value of the panel of the time, not the
    elapsed or moving time.** (The time of the panels is the duration in the
    record of Garmin: the time of the activity as recorded, which is neither
    the whole time with the pauses nor the moving time alone.) An activity
    without the value does not meet a condition on it.
  - Only the activities that meet every condition, and that are of the
    activity types counted, are counted.
- As the note of the window says, **This applies to the training and
  running-form items only, not to the daily items or the estimates.** (as for
  **Activity types counted**).
- Press Enter in a field, or change its value and then press elsewhere or move
  on with Tab, and the conditions apply (never with the Enter that confirms the input of an IME). Where a
  value cannot be used, the window says why (for example **The least distance
  is more than the most.**), and the conditions stay as they were. **Clear the
  conditions** clears them all.
- **Close** or Esc closes the window; a click outside it does not. It also
  closes when the window of **Activity types counted** opens, when another
  view, **Compare years**, or **Full screen** shows, and when another output
  opens.
- While there are conditions, a line with **Clear the conditions** shows just
  under the filters, such as **Filtered by conditions (training and
  running-form items only): the name has “Tempo”, 8–12 km. Activities counted
  in the period: 120; meeting the conditions: 28.** (the numbers are samples).
  While comparing years (also by race day and as a calendar), it gives the
  numbers of the whole output (the days of **All time**), not of the period
  chosen, such as **Activities counted in the whole output: 860; meeting the
  conditions: 190.** It gives no numbers until the
  numbers of the conditions changed are counted, and none while there is no
  panel. On
  the full screen, the line at the top holds the words of the conditions, not
  their numbers.
- The panels count the activities that meet the conditions only. Where none in
  the period does, the second line of a training or running-form panel says
  **No activity of this period meets the conditions.**
- Following the conditions: the training and running-form panels, the
  overview, the bars of the item shelf and the **Items with values** of the
  layouts, **Compare years** (also by race day and as a calendar),
  **Summary…** (also the period before), the activities of a day, week, month, or year, two items
  plotted, the distribution, and the panels, tables, and counts of the shoes.
- Even in those, only the training and running-form items follow the
  conditions.
- Not following them: the panels of **Body (daily)** and **Garmin estimates**,
  the first and the last day of the output and the buttons of the period, the
  years and the races to choose, the counts in the list of the activity types,
  whether **By shoes** can be chosen, and the CSV file of `series`.
- The names come from `normalized/activities.json` of the output, which the
  view page alone reads (`series` does not use the names). A very long name is
  cut at 200 characters, with an ellipsis, and the words of a condition are
  compared with those first 200 characters.
- Where the data of the names of an output is too large, the field of the name
  is grayed, with **The data of the names is too large, so the names cannot be
  used.** (the distance and the duration can be used). Words of the name
  remembered are not used for that output: with a condition on the name only,
  nothing is filtered by the name, so that the numbers are those without
  conditions. The count of the button and the words of
  the line still show them, and the line says **The names could not be read,
  so the words of the name are not used.** (but not while there is no panel);
  the line at the top of the full screen ends the words of the conditions with
  **(the names could not be read, so the words of the name are not used)**.
  Where the data of the names is too large, the page goes on in this way,
  without the names only. A file of the names that is broken stops the
  output, as any broken file does, and **The output could not be opened**
  shows.
- The conditions are remembered together, as one set (when the remembered
  conditions are of a form that cannot be read, none of them is used). They are not part of a layout, and
  choosing a layout does not change them; another output keeps them too. While
  no panel shows, a change of the conditions is not remembered until a panel
  is added ([What is remembered for the next
  time](#what-is-remembered-for-the-next-time)). **Clear the conditions**
  clears the filter in use, and that is remembered too (the next time, there
  are no conditions), while **Forget the remembered settings…** forgets the
  settings.

![Conditions: the window of the conditions open under its button, Conditions: 2, with the words of the name Tempo and a distance of 8 to 12 km; the end of the line under the filters gives the numbers, and the panel of the distance counts the activities that meet the conditions, while those of the resting heart rate and VO2 Max do not change (synthetic data)](assets/gui-guide/view-conditions.en.png)

### Layouts (from 2.2.0)

A layout is a set of items to show as panels, in their order (six items at
most).
The cards of the layouts (buttons that you press to choose a layout) are in
two columns above the item shelf. Press a card, and its items become the panels, in its order. The period, the grouping,
the activity types, and the conditions are not part of a layout: they are
remembered apart ([What is remembered for the next
time](#what-is-remembered-for-the-next-time)).

![The layouts above the item shelf of the view page: the cards of the six built-in layouts in two columns, with the card of Running chosen (synthetic data made for the example)](assets/gui-guide/view-layouts.en.png)

- There are six built-in layouts:
  - **Running**: **Distance**, **Average pace**, and **Average heart rate**
  - **Sleep and heart rate**: **Sleep time**, **Sleep score**,
    **HRV (reference value)**, and **Resting heart rate** (the HRV is a
    reference value read from FIT files, which can differ from Garmin's HRV
    status)
  - **Running volume**: **Distance**, **Time**, **Activities**, and
    **Total ascent**
  - **Running form**: **Cadence**, **Stride length**,
    **Vertical oscillation**, and **Ground contact time**
  - **Load**: **Training load**, **Acute load**, **Chronic load**, and
    **Load ratio**
  - **Garmin estimates**: **VO2 Max**, **Race prediction half marathon**,
    **Race prediction marathon**, and **Endurance score**
- The card of the layout in use is filled, with ✓ before its name. Once you
  add, remove, or move a panel after that, "(changed)" shows under its name.
- An item without a value in the output is a panel too (its second line says
  "There is no value in this period."). When an item of a layout has no value
  anywhere in the output, the card says so, as "Items with values 2/4"
  (counted over the whole output, not the period chosen; for the training and
  running-form items, with the activities of the types counted that meet the
  conditions).
- **Save the panels as a layout…** names the panels shown as a layout of
  your own. A name has 1 to 30 characters, without line breaks or invisible
  characters, and the names of the built-in layouts cannot be used, in
  English or in Japanese (the Japanese names are ランの指標, 睡眠と心拍,
  ランの量, 走りの形, 負荷, and Garmin の推定), nor the name of another of your
  layouts; names that differ only in case or in full or half width are the
  same name. You can keep up to 20 layouts of your own (the built-in layouts
  are not counted). When one cannot be saved, one line says why, where you
  asked.
- **Overwrite the layout** shows only when you changed the panels of a
  layout of your own, and puts the panels shown into it. A built-in layout
  cannot be overwritten: save it as a new layout.
- **Manage layouts…** opens a small window:
  - Your layouts: **Rename**, **Up**, **Down**, **Overwrite the layout**,
    and **Remove**. Here, **Overwrite the layout** puts the panels shown
    into that layout, also when it is not the one in use. A drag of the grip
    (⋮⋮) at the left moves a layout too, and so do ↑ and ↓ on the grip.
    Escape during a drag puts it back. **Remove** asks first, with
    **Keep it** chosen.
  - The built-in layouts: **Hide** and **Show**. A hidden layout has no
    card, and **Show all built-in layouts** shows them all again.
  - **Close** or Escape closes the window. A click outside it does not close
    it, as with the window of **Activity types counted**.

![The window of Manage layouts: two layouts of your own, each with its grip and Rename, Up, Down, Overwrite the layout, and Remove, and under them the six built-in layouts with Hide (synthetic data made for the example)](assets/gui-guide/view-layouts-manage.en.png)

- When the item shelf is folded, **Layouts** in the narrow column at the
  left opens the cards in a small window, to choose one at once.
- The names of the layouts are in the settings on this computer
  ([Privacy](#privacy)). Changes of the layouts made in two tabs at once are
  both kept; a change of a layout that another tab removed says so, and the
  layouts are read again.

### The item shelf and the panels

- The item shelf at the left lists 38 items in four groups: Training (per
  activity), Running form (FIT), Body (daily), and Garmin estimates. The
  running-form items, such as vertical oscillation and ground contact time,
  come from the files that the watch records for each activity (FIT files).
  The bar to the right of an item's name shows the months in which the item
  has data (for the training and running-form items, the months of the whole
  output with activities of the types counted that meet the conditions); it is
  not a bar of a chart. **Find an item** finds an item by its name.
- The items that you tick stand as panels at the right, from the top. Six can
  be shown: with six, the other items cannot be ticked, so remove one first to
  add another. "3/6" next to the heading of the shelf is the number of items
  shown, and the number that can be shown.
- ‹ (named **Fold the item shelf** for a screen reader) folds the shelf.
  **Open the item shelf** on the narrow strip opens it again, and **Add items**
  above the panels chooses items while it is folded.
- The second line of a panel sums it up: the number of steps with records (for
  example, "Months with records: 37"), and the lowest, the highest, and the
  latest value, with their steps. The highest month, for example, is found
  there. The last three years by month can show 37 months with records, not
  36: the first and the last month are both partial months of the period.
- At the top right of a panel are one step and its values: the step at the
  vertical line, which shows when you point at a chart with the mouse, or
  click a chart and press ← or →; otherwise, the last step. As the line moves,
  every panel shows its value of the same step at its top right.
- (From 2.3.0) The second line at the top right gives the number of records
  left out of the value of the step, and why, such as "3 not counted: no
  value". With two reasons or more, each has its number in parentheses, as in
  "no value (2), values disagree (1)". A step that left nothing out has an
  empty second line: the line always takes its room, so a panel keeps its
  height as the vertical line moves (the narrow panels beside an enlarged one
  keep one line, as they show neither the summary line nor **About this
  panel**). Where the line does not fit, the end of its reasons is cut with
  "…", never the number. Pointing at it with the mouse shows the whole, in the
  words of **About this panel**; a screen reader, as the keys move the
  vertical line, hears the whole after the values.
- A step with no record counted and none left out says where it is on that
  line. On a panel of **Training (per activity)** or **Running form (FIT)**,
  it is "This month has no activity counted." between the first and the last
  activity of the **Activity types counted** (of those that meet the
  conditions, where there are any), and "Outside the first and the last
  activity counted." before or after them; on a panel of **Body (daily)** or
  **Garmin estimates**, it is "This month has no record of this item."
  ("month" is the word of the grouping).
- The reasons are only what the output holds: **no value** is both a record
  without the value and a value that normalization left empty as it had a form
  that its field does not take, such as text where a number belongs (only the
  audit files keep such a value, and the view page does not read them, so it
  does not tell the two apart).
- The buttons of a panel are at the right of its heading (in a panel whose
  heading takes two lines, at the left of its second line). A button with a
  symbol shows only the symbol; the names below, such as "Enlarge Distance",
  are what a screen reader reads.
  - **Show as a table**: the numbers of the panel as a table, newest first.
    Its headings do not sort it; the highest value is in the second line of
    the panel. **Show as a chart** goes back.
  - ⤢ ("Enlarge Distance", for example): enlarges the panel; the others become
    narrow panels on the same time axis. On the enlarged panel, ⤢ becomes
    **Show all panels again**, which returns to the panels as they were.
  - ↑ ("Move Distance up") and ↓ ("Move Distance down"): change the order of
    the panels.
  - × ("Remove Distance"): removes the panel, as unticking the item on the
    shelf does.
  - **About this panel**: what the panel leaves out, with counts (for example,
    activities without a value, or records dated after today). From 2.3.0 it
    tells apart the activities whose distance or time is 0 or less (of the
    average pace) and those whose times disagreed and were left empty (of an
    average by time), and, on a panel of **Body (daily)** or **Garmin
    estimates**, it gives the days and the records without a value.
- With two or more panels of the same unit, tick
  **Use the same scale for panels with the same unit**, above the panels at
  the right (left of **Full screen**), to give them one scale. It is not ticked
  at first; untick it to go back.

How the numbers are made (the label next to the name of a panel says how its
values are made):

- Distance, time, count, training load, and total ascent are totals of the
  recorded activities. The time is the duration that Garmin records for the
  activity (`duration` in the Export), which is neither the whole time with the
  pauses nor the moving time alone. The count is the number of activities.
- Only a total is 0 for a step without a record, between the first and the
  last activity of the types counted (meeting the conditions where there are
  some), drawn as a light point, as is a step whose recorded values add up to
  0; before the first and after the last, it is empty, without a point. The 0
  of a step without a record does not always mean that there was no run. The
  point of a 0 is a hollow dot on the base line, which is not the lighter bar
  of a partial step.
- The average pace is the total time divided by the total distance. The
  average heart rate, the cadence, the power, and the running-form items are
  means of the activities weighted by their durations (both calculated by this
  app). The maximum heart rate is the highest value of the step. A step
  without a record has none of these.
- The cadence is in steps per minute (both feet). Garmin's files record it
  of one foot, so this app doubles it (from 2.3.0; up to 2.2, it was the
  value as recorded, half of what the watch shows). That the doubled value is
  the watch's was checked with the running types; a value of another type is
  doubled too. The values of the output do not change.
- A Body (daily) item is the mean of the days with a value. A day without a
  value is never filled with 0 or with the value of an earlier day.
- An item with two or more records a day, such as VO2 Max, shows every record
  as a point by day, and the mean of the records by week, month, or year.
- The race time predictions are Garmin's predictions, not records of runs.

### The overview

- The overview under the panels shows the whole time of the output by month,
  and frames the period shown. Its item is that of the first panel, or of the
  panel enlarged. For a training or running-form item, it counts the
  activities of the types counted that meet the conditions.
- Drag across the overview (move the mouse with its button held down) to see
  the period that you drag over. While you drag, the frame follows, and the
  dates of that period show at the top left of the overview. When you let go,
  the period becomes **Custom range…**. A drag shorter than a week changes
  nothing.
- Near an edge of the frame, where the pointer becomes ↔, drag to move that
  edge only. The other edge stays.
- Inside the frame, away from its edges, a drag does not move the frame: it
  makes a new period from the day where it starts. To move a period and keep
  its length, use ‹ and › next to the period.
- Escape during a drag cancels it, and the period stays.
- To go back to the period before, press its button at the top, such as
  **3 years**.

### The activities of a day, week, month, or year (from 2.2.0)

- On a panel of **Training (per activity)** or **Running form (FIT)**, press a
  bar or a point of the chart (one day, week, month, or year, by the grouping),
  and the list of its activities opens just under the panel. With the
  keys only, select the chart (Tab), choose one with ← or →, and press
  Enter (or Space). One list is open at a time. The panels of **Body (daily)**
  and of **Garmin estimates**, a panel shown as a table, and a panel without
  any value open none.
- A click keeps the chart selected, so that ← and → still move the cross
  line (the period of the list stays). Enter takes you to the heading of the
  list. The period of the list has a blue frame on the chart.
- The columns are **Date and time**, **Name**, and **Type**, then distance,
  time, average pace, average and maximum heart rate, cadence, and total
  ascent (**Name** only where the names of the output could be read; a long
  name wraps). The date and time are those of the place, as the output writes
  them, in a form such as "Fri 10/2 6:30" (their timezone is not changed). A
  list opened from the panel of power, training load, or the running form has
  one more column, of that item. A value that an activity does not have is
  "—".
- Press the heading of a column to order the list by it; each press switches
  between smallest first and largest first, and rows without a value go last
  either way. The date
  and time are ordered as they show.
- Under the list, a line such as "Value of the panel: 108.1 km (activities
  counted: 11)" gives the value of the panel for the period and how many
  activities it counted: the numbers of the reading at the top right of the
  panel. Some activities in the list, such as one without a heart rate, are
  not counted in it. (From 2.3.0) In the column of the item of the panel, a
  row not counted says why, such as **no value** or **no time**; where the
  period has activities not counted, a line under the value of the panel gives
  their number and why, such as "2 not counted: no value".
- The list holds the **Activity types counted** only and, where there are
  conditions, the activities that meet them (where none does, it says so by
  the grouping, such as **No activity of the week chosen meets the
  conditions.**), up to 500 at a time. For
  more, it says how many, and the finer grouping that lists them (**Month**
  for a year, **Week** for a month, **Day** for a week).
- **Close** or Esc closes it, back to the chart. It also closes when the
  period, the grouping, the activity types, the conditions, the output, the
  panels, the marks, **Show as a table**, an enlarged panel, **Full screen**,
  or **Compare years** change; a change of the language or of **Use the same
  scale for panels with the same unit** keeps it. The list is not remembered
  and never written to a file.
- Where the numbers of a list and of the panels do not agree, see
  [When the output changes while you look](#when-the-output-changes-while-you-look).

![The activities of a day, week, month, or year: October 2026 pressed on the panel of the distance, a list of 11 activities opened just under it (made-up names of training in the column of the names), a blue frame on that month of the chart, and "Value of the panel: 108.1 km (activities counted: 11)" under the list (synthetic data made for the example)](assets/gui-guide/view-list.en.png)

### The laps of an activity (from 2.3.0)

- Press **Laps…** in a row of the list, and the window of the laps of that
  activity opens at the right above the panels, where **Summary…** opens. The
  kinds of the laps are as the watch recorded them in the FIT file: Warm Up,
  Active, Interval, Recovery, Rest, Cool Down, and Unknown (a lap with no kind
  recorded, or of another kind).
- The window holds the summary by kind (laps, time, distance, average pace,
  average heart rate) and the table of the laps (lap, kind, time, distance,
  pace, average and maximum heart rate, cadence). The time is the timer time,
  without the pauses. The average pace is the total time divided by the total
  distance, and the average heart rate is weighted by time. A lap without a
  distance (a rest standing, for example) has no pace and is left out of the
  average pace. The cadence is shown for the running types only, in steps per
  minute.
- An output does not hold the kinds of the laps, so this app reads the FIT
  file of the activity from the Snapshot Store that it remembers, only when
  **Laps…** is pressed. It writes nothing and sends nothing. Reading can take
  a few seconds to some tens of seconds.
- Where the laps cannot be shown, the window says why, and what to do where
  something can be done. For an output normalized without the Snapshot Store,
  and for an activity that the output cannot tell apart from another,
  **Laps…** is gray, and the reason is under the list. The laps of a FIT file
  that holds more than 10,000 laps or 1,000 sessions are not shown: the
  window then says that the file holds more laps or sessions than the view
  page reads (from 2.4.0; up to 2.3.0, it said that the file could not be
  read as the record of an activity).
- Close the window with **Close** or the Esc key. **Laps…** in another row of
  the list shows that activity in the window. Closing or changing the list
  closes the window too.

### Marks (from 2.2.0)

- Marks are your own events on the calendar, such as races, injuries, or new
  shoes. **Marks…** above the panels opens their window: choose the kind
  (**Race**, **Injury**, **Shoes**, or **Other**), give a name of 1 to 30
  characters and a date, and press **Add**. With a **Last day** too (for a
  span only), the mark is a span; without one, it is a mark of one day. In
  the list of the window, each mark has **Change** and
  **Remove** (it asks first, and **Keep it** is the button chosen then). There
  can be 200 marks.
- Marks show as thin vertical lines on every panel, told apart by the form of
  the line: a race a full line (in the color of the text), shoes a dotted
  line, another mark a dashed line, and an injury a dash-dot line (long dashes and
  dots in turn). A
  span is a light band whose edges, its first and last day, are the line of
  its kind. The overview gives each mark only a short line at its top,
  whatever its kind (a span at its first day). Their names are on the top
  chart (where they would meet, only their number, such as "3 marks"). Clear
  **Show marks** to hide them; this is remembered.
- Marks never change the numbers. The top chart tells a screen reader (the
  software that reads the screen aloud) how
  many marks are in its period, and the names and days of up to 10; the
  other charts tell how many.
- Marks of the kind **Race** can be compared in
  [Compare by race day](#compare-by-race-day).
- This app keeps the marks only in `gui-marks.json`, in the folder of the
  settings of the GUI on this computer ([What is remembered for the next
  time](#what-is-remembered-for-the-next-time)). They are your own words, so
  they never go into an output, the Support Bundle, or the text of a report on
  GitHub. An image you save shows them where you choose **Put in the lines
  and names of the marks** in [Saving as an image](#saving-as-an-image-from-220)
  while the page shows the marks, and when you save a comparison by race day.
- Where the file of the marks cannot be read, or was written by a newer
  version of this app, the marks do not show and the file is never written
  over (**Add**, **Change**, and **Remove** are grayed, and the bar at the
  bottom says why). The marks of a file that a newer version wrote show in
  that version of this app. If a file that cannot be read was edited by
  hand, put it back as it was; if it was not, tell us
  ([Report a problem on GitHub](#report-a-problem-on-github)). To start anew,
  stop the GUI, and move that file to the Trash (the Recycle Bin on Windows;
  [Later launches](#later-launches)
  says where it is): the marks in it are gone then.

![Marks: **Show marks** and **Marks…** above the panels, the lines of the marks on every panel (a race as a full line, an injury as a band), their names on the top chart, and the window of the marks on the right (marks made up for the example)](assets/gui-guide/view-marks.en.png)

### Full screen

- **Full screen** above the panels shows the charts and the overview alone: on
  the whole screen when the browser can show the page in its full screen,
  otherwise in the whole window. A line at the top names the output, the
  period, the activity types, and, where there are conditions, their words
  (not their numbers); where the names of the output could not be read and
  there are words of the name, the words end with **(the names could not be
  read, so the words of the name are not used)**.
- In full screen too, a drag across the overview changes the period (the
  buttons of the period at the top do not show).
- **Back (Esc)** or Escape returns to the page. In the browser's full screen,
  Escape ends the browser's full screen, and the page returns to its panels as
  well; the help panel of **Help** at the top right, if it was open, stays
  open.
- Escape during a drag across the overview only cancels the drag, and the
  page stays in full screen. In the browser's full screen, the first Escape
  ends the browser's full screen, and cancels the drag as well.
- Full screen is not remembered: the next time, the page opens as usual.

### Compare years (from 2.2.0)

- Each panel has **Compare years** in its heading. It compares the item of
  that panel year by year. **Show all panels again** goes back; the panels,
  the period, and the grouping are then as they were before (the grouping
  while comparing is chosen apart from that of the panels). An output without
  any dated record has no years to compare, and the button is grayed.
- The bar above the panels has the choices:
  - The list of items in the title (where the item compared is named): to compare another item.
  - **Show as**: **One row per year** (a row a year, with one scale for all
    the rows), **Overlay** (a line a year on one panel, with the year at the
    end of each line), **Running total** (see below), or **Calendar** (see
    [Calendar](#calendar)). At first, **One row per year**.
  - **Month**: **Whole year**, or one month of each year, from January to
    December (not the grouping **Month**).
  - **Line**: only for an item of several lines, such as VO2 Max (it has a
    line for each activity type, and its lines also split on the day when the
    records of Garmin that its values come from change from the activity
    records to the MaxMet records, as the note of its panel says), by the
    names of the key of its panel. At first, the line whose records start the
    latest; where a line with the same date in its name in the key is a
    running line, that running line (of the lines Until April 30, 2023 and
    From May 1, 2023, mostly the second one).
  - **Show as a table**: the days, weeks, or months in rows (the first column
    named by the grouping) and the years in columns, each year with a column
    of values and one of counts (**Count**: the activities, the days with a
    value, or the records, by the item, as a note under the table says); the
    last row has the value of the year (or of the month). * marks one cut
    short (by an end of the output, of the year or month, or by the race
    day), and — one not in the year (outside the output, or
    a day such as 29 February that the year lacks). From 2.2.1, choosing
    another way in **Show as** brings back the chart, with its legend;
    changing the item, the years, the month, or the races keeps the table. In
    2.2.0, while **Compare years** is open, the table stays when you change
    **Show as**: to bring back the chart, press **Show as a chart** or
    **Show as a calendar**.
  - **Years**: the years of the output. At first the newest four, and
    **Up to 6 years**. The years chosen are not remembered: each time, the
    newest four. **Show as** and **Month** are remembered for the next time
    ([What is remembered for the next
    time](#what-is-remembered-for-the-next-time)).

![Compare years as it opens: the distance in one row per year, four rows from 2026 to 2023 with bars by month and the total of each year, the bar of the item, the way, the month, and the years above, and the line of what is not used under the filters (synthetic data made for the example)](assets/gui-guide/view-compare-rows.en.png)

![Compare years with Overlay: the lines of four years of the distance on one panel, the year at the end of each line, and the box of the values of October beside the cross line (synthetic data made for the example)](assets/gui-guide/view-compare-overlay.en.png)

- The grouping is chosen in **Group by**: **Day**, **Week**, or **Month**
  (**Day** or **Week** with one month chosen in **Month** of the bar). At
  first **Month**; **Day** for a running total and with one month chosen.
- How the periods are placed:
  - A week is placed by its order from the week of 1 January (with one month
    chosen, of the first day of that month), the weeks running from Monday;
    a year may have 54. The first and the last week of a year (or of the
    month) hold only its days (partial), so that their values can differ
    from those of the same weeks on the panels.
  - A day is placed by its month and its day; 29 February has a value only
    in a leap year.
  - With one month chosen, the days go to the last day of that month in the
    years chosen.
- The value beside each year, such as "Total of the year", is counted as on
  the panels. Where the output starts or ends within a year (or within the
  month chosen), its value is partial, and its heading says so, for example
  "(to October 21)".
- (From 2.3.0) The highest of each year: the period with the largest value in
  the year (with one month chosen, in that month) is marked. Its period and
  value are those of **Highest** on the second line of a panel (of a total,
  among the periods with records); of periods with the same value, the
  earliest, decided before rounding. Every item has it; of the average pace,
  it is the period with the largest time ÷ distance, the slowest.
  - With **One row per year**, the heading of a row says, after "Total of the
    year" and the like, "▼Highest 201.3 km (January 2026)", and a small ▼ is
    above the highest bar (of an item drawn as a line, its point). Where the
    heading has no room, it shrinks from its period with "…" (it is read out,
    and saved in a picture, whole).
  - **Show as a table** writes the highest value in bold, with ▲ (read out as
    "highest"); the note under the table says what it is.
  - The charts of **Overlay**, **Running total**, and **Calendar** have none,
    nor has the table of a running total (its values are added up).
- **Running total** is for Distance, Time, Activities, Training load, and
  Total ascent only. A period without a record (0) adds nothing, and a period
  without a value breaks the line; the total goes on from what it was, so
  that the running total at the end of a year is its "Total of the year".
  Its table has no columns of counts, which the tables of the other ways have.
  For any other item, **Running total** is grayed,
  and **About running totals** says why.
- While comparing, the period, ‹ ›, the days of a custom range, the item
  shelf, and the layouts are not used, and are grayed; so are the groupings
  **Auto** and **Year**, and the grouping **Month** too where one month is
  chosen in **Month** of the bar. A line under the filters says so. The overview is not shown. **Activity types counted** and
  **Conditions…** still apply: a change of them also applies to the panels
  after the way back, and is remembered.
- Readings: with **One row per year**, at the top right of each row; with
  **Overlay** and **Running total**, in a box beside the cross line: each
  year's own period (for a week, its days in that year) and its value. At
  first, and after a change of the grouping or of the month, they are of the
  last period of the newest year, where the cross line stands too. Pointing at
  a chart moves them to the period pointed at. Select a chart and press ← or
  → to move by one period, Page Up or Page Down by 12, and Home or End to an
  end; the periods and the values of the years are then read aloud.
- With **Overlay** and **Running total**, each year has a color of its own: of
  the years chosen, newest first, the purple of the page, orange, teal, navy,
  dark blue, and light blue (on a dark screen, navy becomes a light gray, dark
  blue a brick red, and light blue a yellow), and the 5th and 6th years are
  dashed too. Taking a year out colors the years left again, newest first.
- With **Overlay** and **Running total**, press a year in the legend, a line,
  a point, or the year at the end of a line to highlight that year: its line
  gets thicker and goes on top, and the other years fade. Press it again, or
  press Esc on the chart or on a year in the legend, to go back. A press away
  from the lines and the points changes nothing. The year highlighted is not
  remembered. Comparing by race day works the same way. In forced colors (a
  contrast theme of Windows, for example), the other years do not fade; the
  year highlighted only gets thicker.
- Where the numbers cannot be shown, **The numbers could not be shown** shows
  under the bar above the panels, with the reason and its code, in the words
  of a stop of the panels. Where it says **There are too many numbers to show
  at once.**, group by **Week** or **Month** (by **Week** with one month
  chosen). For another reason that shows again when you try again, tell us
  the reason and the code ([Report a problem on
  GitHub](#report-a-problem-on-github)). Where the output can no longer be
  read (where it is broken, for example), **Compare years** closes too, and
  **The output could not be opened** shows.
- Where the values of the years or races and the numbers of the panels do not
  agree, see
  [When the output changes while you look](#when-the-output-changes-while-you-look).

#### Calendar

- To compare amounts, use **One row per year**; to see the days in their
  order (when you ran, and where days without a recorded activity ran on),
  use **Calendar**.
- **Calendar** in **Show as** makes a strip of each year: the weeks across
  (from the week of 1 January) and the days of the week down, Monday to
  Sunday, each day colored by its value. The strips of the years chosen are
  one under another.
- It goes by **Day** only, and the choice of the **Month** is not used and
  grayed (the month chosen stays, and comes back with the other ways). It cannot be used while comparing by race
  day. Nor can it be used for an item that can have several records a day
  (VO2 Max, the race predictions (5K, 10K, half marathon, and marathon),
  Training readiness, Acute load, Chronic load, and Load ratio); for such an
  item, **Items that cannot be a calendar** says why.
- The legend above the strips gives up to six steps. Each holds its left
  value and not its right one (10–20: 10 or more, under 20). A color further
  right in the legend only means a higher value. The steps are the same for
  every year chosen.
- **About the legend**, at the right of the legend, opens the rule of the
  steps and, for a total or a count with days without a recorded activity
  (0), their number.
- For a total or a count, a day without a recorded activity (0) is an outline;
  a day without a value and a day outside the output are not drawn. A day
  without a recorded activity has no activity counted on it; a day without a
  value has no value of the item (such as a day before the first activity
  with the item). A recorded 0 (activities of 0 km) takes the first step. With conditions, these are of
  the activities that meet them.
- At the left of a strip: the year (with its days where it is cut short,
  such as **(to October 21)**), the value of the year, and the value of the
  day chosen. The day chosen is the same day of the year in every strip
  where it can be: 28 February for 29 February in a common year, and, for a
  day outside the output in that year, the nearest day of the output in that
  year.
- Press a square, or select a strip and use ← and → (a week), ↑ and ↓ (a
  day), and Home and End (the first and last day of the year in the output).
  The arrows move otherwise than with **One row per year**, where ← and → move
  one period. Tab goes to the next strip. The date, the day of the week, and
  the value of the day chosen are read out too.
- **Show as a table** gives the days in rows and the years in columns;
  **Show as a calendar** goes back. In forced colors (a contrast theme of
  Windows, for example) the steps can be hard to tell apart; the values are
  at the left of a strip and in the table.

![Compare years as a calendar: the strips of the distance from 2026 to 2023, each day in up to six steps of color and a day without a recorded activity as an outline, with the legend above the strips and the year, the total of the year, and the value of the day chosen at their left (synthetic data)](assets/gui-guide/view-compare-calendar.en.png)

#### Compare by race day

- In the title of the bar, choose **year** or **race day** to compare by.
  **race day** can be pressed with two race marks or more (marks of the kind
  [**Race**](#marks-from-220)) whose days from the Monday 24 weeks before the
  week of the race to the race day overlap the days of the output, from its
  first to its last (always 24 weeks, whatever **Span** is, and whether or not
  those days have activities); otherwise it is grayed, and a line beside it
  says why.
- The races show as cards in the place of the years, newest first: the
  newest four at first, and up to six. A race after the last day of the
  output can be chosen too: its weeks so far show.
- **Span**, in the place of the month, goes from 2, 4 (from 2.3.0), 8, 12, 16
  (at first), 20, or 24 weeks before to the race day (for a race mark with an end day, the race
  day is its first day, and the days after it are left out). It counts back
  from the Monday of the week
  of the race, so that every race has as many weeks. The grouping is **Week**
  or, from 2.3.0, **Day** (**Week** at first), also for a running total. The ways to show are those of the years
  without **Calendar**; **One row per year** becomes **One row per race**,
  which is the way at first.
- **Race week (to the race day)**, a week of the readings and the table,
  goes from the Monday of the week of the race to the race day. Where the race is not on a Sunday (or the output ends
  within that week), it is a week cut short, as the ends of a year are (a
  light, edged bar, a * in the table, and (partial) in the readings). The
  heading of a row gives the value of the whole span counted at once, such as
  "Total of this span"; the last row of the table is the span itself, such as
  "Total of the days from 16 weeks before to the race day".
- (From 2.3.0) By **Day**, every race is lined up on its race day at the right
  end, and its days are placed by how many days they are before it (the axis
  says, for example, 28 days before). The days of the span are those of
  **Week** (from the Monday some weeks before the week of the race to the race
  day), so the heading of a row and the last row of the table give the same
  values as by **Week**. Where a race is not on a Sunday, the first few days at
  the left are not in its span:
  the table says **Not in span**, the readings say so, and a note under the
  table says what it means. The day stays when the way to show or the item
  changes.
- (From 2.3.0) As by year, the highest period of the span of each race is
  marked: of the distance, by week, the week with the most in the span, and by
  day, for a full or half marathon, mostly the race day itself.
- The card of a race shows the head of its name and its date (for example,
  Spring marathon 3/15/2026), and tells a screen reader its whole name and its
  days (for a mark of a span, its first and last day).
- Where removing or changing marks (also forgetting the settings in the other
  tab) leaves fewer than two races, the comparison goes back to the years. A
  race that is gone never shows.
- The way to compare (by year or by race day) and the weeks of the span are
  remembered for the next time; the races chosen and **Day** are not (it opens
  by **Week**).

![Compare by race day: the distance in one row per race, four races with the bars of their weeks from 16 weeks before to the race day, and the name and the date of each race with "Total of this span" in the heading of its row (marks and data made up for the example)](assets/gui-guide/view-compare-race.en.png)

### Other views (from 2.2.0)

- **Other views** above the panels shows **Plot two items**, **Distribution**,
  **By shoes**, or **Compare with the output before** (from 2.3.0) in the
  place of the panels. Enter, Space, or ↓ opens its menu on the first item; ↑,
  ↓, Home, and End move in it, and Esc closes it, back to its button. Tab or a
  click elsewhere closes it too.
- While one shows, the **Items**, **Layouts**, and **Group by** are not used;
  a line under the filters says so. The **Period**, ‹ ›, the days of a custom
  range, **Activity types counted**, and **Conditions…** can be used, and a
  period, activity types, or conditions changed here stay for the panels when
  you go back. **Compare with the output before** uses no period, activity
  types, or conditions either.
- **Show all panels again** goes back, the focus (where the keys act) on
  **Other views**. To go from one of these views to another, go back to the
  panels first with **Show all panels again**, and then choose it in
  **Other views**. While
  comparing years, **Other views** is not shown.

#### Plot two items

- Each activity is one point, one item across and another up, chosen in the
  lists of the title, **Item across** and **Item up**; at first the average
  pace across and the average heart rate up, and later the two chosen last. An
  item chosen in one list cannot be chosen in the other, and the list says
  why. The items are the 15 of **Training (per activity)** (without
  **Activities**) and **Running form (FIT)**; those of **Body (daily)** and
  **Garmin estimates** cannot be chosen.
- A line under the title gives the numbers only: the points, the activities of
  the period, those with both values, and those without (with conditions, all
  of them of the activities that meet them). Only the newest 5,000 are
  plotted; where there are more, a line says so (a shorter period shows them
  all). **This app shows no relation or cause between the two items plotted.**
  is always under the points.
- Each scale goes over the values of its item, not from 0. A smaller value of
  the average pace is faster: further down as the item up, and further left as
  the item across.
- Press a point, or select the chart and use ← and → (one point in the order
  of the dates and times) and Home and End (the first and the last): its date
  and time with the year, its type, its two values, and how many more have the
  same values, if any, are at the top right, and are read out too.
- **Show as a table** gives one row an activity (the date and time, the type,
  and the two values), ordered by the buttons of its heads (newest first at
  first); **Show as a chart** goes back.
- Where an item changes, the points before are not shown until the new ones
  come; where the period, the activity types, or the conditions change, the
  points stay, dimmed, until then.

![Plot two items: a point an activity for the average pace (across) and the average heart rate (up), the point chosen at the right with its date and time, type, and two values at the top right, and the words under the points that the app shows no relation (synthetic data)](assets/gui-guide/view-plot.en.png)

#### Distribution

- How many activities fall in each range of one item, as bars. Choose the item
  in the list of the title: the distance at first, and later the item chosen
  last, among the 15 items of **Plot two items**.
- Each item has the width of its ranges in the table below. A range holds its
  left value and not its right one (10–11 km: 10 km or more, under 11 km).

| Item | Width of a range |
| --- | --- |
| Distance | 1 km |
| Time | 10 minutes (0:10) |
| Average pace | 10 seconds (0:10 /km) |
| Average heart rate | 5 bpm |
| Maximum heart rate | 5 bpm |
| Cadence | 10 spm |
| Power | 10 (same unit as Garmin, not named) |
| Training load | 10 (same unit as Garmin, not named) |
| Total ascent | 10 m |
| Vertical oscillation | 0.5 cm |
| Ground contact time | 10 ms |
| Ground contact time (%) | 1% |
| Ground contact time balance | 0.5% |
| Vertical ratio | 0.5% |
| Stride length | 0.05 m |

- In the table, 0:10 is hours and minutes for the time (10 minutes), and
  minutes and seconds for the average pace (10 seconds a kilometer).
- The ranges count the values before they are rounded. The list and the points
  show rounded values, so an activity near the end of a range can look as if
  it were in the next one: 10,999.6 m shows as 11.0 km, and is in the range
  10–11 km.
- Where there would be more than 200 ranges from the first with a value to the
  last (those of no activity too), each range is the first of 2, 5,
  10, ... times as wide that is enough, and a line says so. A range of no
  activity has no bar (0 in the table).
- A line under the title gives the numbers only: the activities counted, those
  of the period, and those without a value. With conditions, they count the
  activities that meet them. For the average pace, **A smaller value is faster
  (further left in the chart is faster).** is there too.
- Press a bar, or select the chart and use ← and → (one range at a time, those
  of no activity among them) and Home and End (the first and the last): the
  range and its activities are at the top right, as **10 km or more, under 11
  km: 42**, and are read out too.
- **Show as a table** gives the number of activities of each range; **Show as a chart**
  goes back. An end of a range (its left or its right value) that is too large
  to write, as a record of an error can make it, is a dash (—).

![Distribution: the bars of the distance, a range of 1 km each, with the range chosen, 10 km or more, under 11 km, framed and its activities at the top right (synthetic data)](assets/gui-guide/view-spread.en.png)

#### By shoes

- Each pair of shoes is a panel, with its distance by month as bars (as a line
  over a period of more than 220 months). Every panel has the same time axis,
  across the period chosen, and the same scale (one color). As bars, a month
  that the period cuts is drawn lighter, with an edge. Where there are many
  panels, scroll through them.
- A month without an activity with the pair, between the first and the last
  month that it was used in the output (by an activity of the types counted
  that meets the conditions, where there are some, also outside the period
  chosen), is 0, a hollow dot on the base line, as is a month whose activities
  with the pair add up to 0; before the first and after the last, it is empty.
  A month of 0 does not always mean that the pair was not used (it may not
  have been set in Garmin).
- The panels are the gear set on activities in Garmin whose type is shoes
  (other gear is left out). A name is the one in Garmin; without one, the make
  and model; without either, **Shoes without a name**. A long name is cut
  short with an ellipsis. Shoes of one name are told apart by their start date
  after the name (the day set in Garmin, where it is theirs alone) or by a
  number, which are never cut.
- The panels go by the day each pair was last used in the period, the newest
  first (on the same day, in the order of Garmin's gear). Shoes not used in
  the period have no panel.
- A line under the title gives the numbers only: the pairs, the activities of
  the types counted in the period, and those with shoes. With conditions, the
  panels, the tables, and this line count the activities that meet them (also
  the shoes shown, the first and the last month of use that bound the dots of
  0, the first and the last day of use in the table, and their order). Under the
  panels, **The shoes are as set in Garmin (of Garmin's gear, the shoes only).
  Their names, start and end dates, and maximum distance are the values set in
  Garmin as they are.** is always shown, and a line for each count of 1 or
  more: the activities without shoes, those not known to have shoes (their
  gear is not in the output, or of a type not known, or they cannot be linked
  to gear), those with two or more shoes (they count for each, so the panels
  of the shoes can add up to more than the distance panel), those with shoes
  but without a distance (in the counts, not in the distances), and the shoes
  without an activity in the period. Where no activity of the period and the
  types (and of the conditions, where there are some) has shoes, **No activity
  of this period and these types has shoes.** shows in the place of the
  panels.
- Move the pointer over a panel, or select a panel (Tab) and use ← and → (a
  month) and Home and End (the first and the last month), to choose a month:
  every panel gives its distance at the top right (at first, the last month).
  With the keys, the name of the shoes and the distance are read out.
- **Show as a table** gives two tables: one of the shoes (the distance and the
  activities in the period, the days first and last used in it, and the start,
  the end, and the maximum distance set in Garmin), and one by month (a row a
  month, a column a pair of shoes, with the distance and the activities),
  whose months stay at the left as it scrolls to the right. **Show as a
  chart** goes back.
- Where no activity of the output (up to today, of any type, and without the
  conditions) has shoes, **This output has no shoes to show.**, and where the
  data of the shoes is too large, **The data of the shoes is too large to
  read.** shows under **By shoes** in the menu, which then cannot be chosen: ↑
  and ↓ stop on it, and pressing it does nothing. Where only other periods or
  types have shoes, it can be chosen, and **No activity of this period and
  these types has shoes.** shows in the place of the panels.
- The start, the end, and the maximum distance are the values set in Garmin,
  as they are. This app says nothing from them, such as when to change shoes.
- (From 2.3.0) **Count the work laps…** above the panels shows the tables and
  says how many runs it reads (leaving out those known not to be readable).
  **Read** reads, from the Snapshot Store that this app remembers, the FIT
  files of the runs with shoes of this period and of the types counted (and
  of the conditions, where there are some), and shows the table **Work laps
  (Active, Interval) by pair** above the table of the shoes: the pair, the
  work distance, time, average pace, average heart rate, and the runs counted
  and not counted. While it reads, it says how many runs it read, and
  **Stop** stops it (what was read is dropped). With many runs, it takes
  time.
- The work laps are the laps whose kind, as the watch recorded it in the FIT
  file, is Active or Interval. Warm Up, Recovery, Rest, Cool Down, and laps of
  no known kind are not counted. A run whose laps are all of the work kinds
  counts whole. The average pace is the total time over the total distance
  (of the laps that have both, with a distance above 0), and the average
  heart rate is weighted by time, as in the window of the laps.
- A run with two pairs of shoes counts for each pair. The runs not counted
  (no FIT file, laps of unknown kind, and so on) are not counted as 0: the
  line under the tables says how many and why, and **How it counts** opens
  the rest of the counts.
- One counting reads at most 5,000 runs with shoes. Another period, other
  types, other conditions, or the output read again drops the counted table
  (press again). For an output made without the Snapshot Store, the button
  cannot be pressed, and the line says why. The table of the work laps is
  not in a saved picture.

![By shoes: the panels of made-up shoes (one of them named with its start date, as another pair has the same name), the distance of the month chosen by the cross line at the top right, the sentence that the work laps cannot be counted for this output, and the notes under the panels (synthetic data)](assets/gui-guide/view-shoes.en.png)

#### Compare with the output before (from 2.3.0)

- It lists the records that changed between the output shown and the output
  before it: the activities new, the activities whose values changed (what
  changed, before and now), the activities whose shoes changed, the activities
  in the output before only, and the shoes themselves (pairs new, pairs whose
  name, start or end date, or maximum distance changed, and pairs in the
  output before only). Above the lists, lines give the numbers, as the
  normalization page does. Each list of the activities is newest first, its
  dates with their years; the list of the shoes gives the pairs new, then the
  pairs that changed, then the pairs in the output before only, each in the
  order of `normalized/gear.json` of its output.
- The output before is the readable output just before the output shown in the
  list of earlier outputs (see [Later launches](#later-launches)). Where the
  two were not normalized the same way, by the same version, and with the same
  timezone, where there is no output before, or where the output shown is not
  in that list (one chosen from another place, or one that left it after 10
  newer outputs), the item of the menu says why under its name and cannot be
  chosen.
- It compares the columns of the list of a period (date and time, name, type,
  distance, time, average heart rate, maximum heart rate, cadence, total
  ascent) and the shoes. The average pace is made of the distance and the
  time, so its change shows as a change of one of them. The daily records
  (body records and estimates), the columns that the list does not have
  (training load, power, and others), records without a date, and records
  after today are not compared, and no period, activity types, or conditions
  are used: the records themselves are compared.
- The activities are matched by the field that tells records apart
  (`garmin_activity_key`); a record without it, or with a value that two
  records or more hold, is not matched, and only their number is given. A
  record without an id shows as one in the output before only and as one new
  when its values change. Where one of the outputs had names or shoes too
  large to read, the names or the shoes are not compared, and a line says so.
- Between outputs made from Snapshots, a run deleted in Garmin stays in the
  output, so it is not among the records in the output before only: only
  outputs made from one Export alone show it. Why a record changed (deleted or
  corrected in Garmin, for example) is not in an output, and is not said.
- A list gives up to 500 activities, or 500 pairs of shoes; the others are
  counted only (in the lists of the activities, the older ones). An activity
  or a pair whose values changed has a row for each value that changed, so
  that its list can have more than 500 rows. The output before is only read: nothing compared is written or remembered (the panels
  show at the next launch), and the view cannot be saved as a picture. It is
  the same when **Compare on the view page** of the normalization page opens
  it.

### Summary (from 2.2.0)

- **Summary…** above the panels opens a window with a table of the items of
  the panels: the value of each in the period shown and in the period of the
  same length just before it (for **1 year** and the like, years counted by
  the dates, so that the days can differ by one; see below), and their
  difference. It opens where the window
  of **Marks…** opens; only one of the windows of **Marks…**, **Summary…**,
  saving, and the laps opens at a time. **Close**, or the
  Esc key in the window, closes it (a press outside it does not). Whether it
  was open is not remembered.
- It can be used with panels, while years are not compared, no other view
  shows, and the page is not in **Full screen**. Meanwhile the window hides; it
  shows again, and counts again, when they end.
- Its rows are the items of the panels, in their order. An item of several
  lines, such as VO2 Max, has a row for each line, named as in the legend; a
  line that only the period before has can give a name that the legend of the
  panel does not have.
- Its columns are **Item**, the period shown (**The last year**, **This
  period**, and so on), the period before (**The year before**, **The 31 days
  before**, and so on), and **Difference**. For **All time**, there are no
  columns of the period before and of the difference.
- A value is that of the whole period, counted with the same **Activity types
  counted** and conditions as the panels, in the way of its item in this
  table. Its words are those beside the heading of a panel by week, month, or
  year; by day, that heading says **Value of the day** for an item such as
  **Mean of the days with a value**, and **Every record (points)** for a mean
  of the records, but the summary counts the same way. A mean of the records weighs a day with several records as many times.

| How it is counted | Items |
| --- | --- |
| Total of recorded activities | Distance; Time; Training load; Total ascent |
| Number of recorded activities | Activities |
| Total time ÷ total distance (calculated by this app) | Average pace |
| Time-weighted mean (calculated by this app) | Average heart rate; Cadence; Power; Vertical oscillation; Ground contact time; Ground contact time (%); Ground contact time balance; Vertical ratio; Stride length |
| Maximum in the period | Maximum heart rate |
| Mean of the days with a value | Resting heart rate; Stress level, daily average; Body Battery charged; Body Battery drained; Sleep time; Deep sleep; Light sleep; REM sleep; Sleep score; HRV (reference value); Endurance score; Hill score; Sleep need |
| Mean per day of the days with a value | Steps |
| Mean of the records (combined by this app) | VO2 Max; Race prediction 5K; Race prediction 10K; Race prediction half marathon; Race prediction marathon; Training readiness; Acute load; Chronic load; Load ratio |

- The steps are a total of each day, so that they are written as **Mean per
  day of the days with a value**, but they are counted as **Mean of the days
  with a value** is.
- A period without a value says **No value**. An item that is a total or a
  number of recorded activities is 0 for a period without an activity of the
  types counted (that meets the conditions, where there are some) where the
  period reaches between the first and the last such activity in the output,
  and then has a difference; a period with activities but none with a value of
  the item, and one that does not reach between them, says **No value** (but
  where the period before is wholly outside the output, it is a dash (—), as
  below).
- The period before is, for **1 year**, **3 years**, and so on, as many years,
  counted by the dates, up to the day before the period shown; for a range of
  **Custom range…**, the same number of days just before it, and the column
  gives the days, such as **The 31 days before**.
- The line under the title gives the days that the two periods count, in the
  output. They can differ from those of the period moved with ‹: ‹ moves by
  the same number of days, so where the year shown has 29 February, the period
  it moves to and the year before differ by a day; and at the first day of the
  output, ‹ keeps the length and moves the period back into the output.
- ‹ and › make the period a range, and the columns then say **This period** and the
  days of the range moved (**The 365 days before** from **1 year**, or 366 for
  a year with 29 February).
- A difference is the value now minus the value before, as a sign and a number
  only, that of the two values as the table writes them (no color, no arrow,
  and no word such as more or less). It is a dash (—) where a value is missing
  or where the output cuts a period. The values of a period that the output
  cuts are marked *, with a note under the table of the days of the output in
  it. Where the period before is wholly outside the output, its column is
  dashes too, and the line under the title says **outside the output**.
- As the note under the table says, a value counts only the records with a
  value in the period. For an item whose records start in the middle, such as
  the total ascent, a period with records in a part of it only has a smaller
  total, and the difference can be large.
- The window takes the focus on its title. Tab goes to **Close** and to the
  table, which ↑ and ↓ scroll (its row of headings stays in place).

![The summary: the window of Summary… above the panels, with the last year, the year before, and their difference, and a row for each line of VO2 Max (synthetic data)](assets/gui-guide/view-recap.en.png)

### Saving as an image (from 2.2.0)

- Makes what you see one image file in SVG (a format of images that stay sharp
  when enlarged, which a browser opens). **Save as image…** is right after
  **Summary…** in the row above the panels, and right after **Show as a
  table** in the bars of **Compare years**, **Plot two items**,
  **Distribution**, and **By shoes**. It opens a window under the row of the
  button; only one of the windows of **Marks…**, **Summary…**, saving, and the
  laps opens at a time.
- The row above the panels does not show while years are compared, another
  view is shown, or in full screen. Without panels, its **Save as image…**
  cannot be pressed.
- The window closes when you go from the view it opened in (the panels,
  **Compare years**, or another view) to another view. In full screen it does
  not close but hides, and shows again after it (the window of **Summary…**
  hides while years are compared, another view is shown, or in full screen,
  and shows again after them).
- Each time the window opens, its choices are the first ones again: all the
  panels, the light colors, and no marks (nothing is remembered).
- (From 2.3.0) With **PNG** under **Format** in the window, the picture
  becomes a PNG in the sizes of social media posts seen on a phone:
  choose **4:5 portrait (1080×1350)** (the first), **1:1 square (1080×1080)**,
  or **9:16 portrait (1080×1920)** under **Size**. So that its words read on a
  phone, a PNG draws the charts again about as wide as the screen of a phone
  and makes them 2.5 times as fine (the numbers are those of the page; only
  the room they are drawn in changes; the words of the time axis are thinned
  at even steps where they would meet).
- A PNG shares its whole frame among the panels, so with many panels each
  chart is lower; where they do not fit, the window says so (show fewer
  panels, or choose a taller size). The format and the size go back to the
  first ones too each time the window opens (SVG, 4:5; nothing is remembered).
  The name of a PNG is that of the SVG with its size at the end (for example
  `garmin-view_2025-10-22_2026-10-21_dist_4x5.png`).
- With the panels, **Panels to save** saves all of them or **This panel
  only** (the panel chosen in the list beside it; at first, the top one of
  those not shown as a table), **Colors** gives **Light** or **As on the
  screen**, and **Marks**
  can **Put in the lines and names of the marks**. A panel shown as a table
  does not go in, and where the page shows no marks, no mark goes in.
- In **Compare years** and the other views, the window names in one line what
  it saves, and what you see becomes one picture, without the choices of the
  panels and the marks. By
  race day, the names of the races, which are the names of the marks, always
  show. By shoes, the window also says **The names of all the shoes show too,
  also of the rows not on the screen.** With words of the name in the
  conditions, the window of every view also says **The words of the conditions
  show too.**
- The name of the file holds dates (or years) and the keys of the items
  (short names of the items, such as `dist` for the distance; not a secret
  like the key of the launch) only
  (for example `garmin-view_2025-10-22_2026-10-21_dist-pace-hr.svg`): the
  years compared, oldest first (`garmin-compare_2018-2022-2025_dist.svg`), the
  days of the races, oldest first (never their names), or the period and the
  keys of two items plotted, of a distribution, or of the shoes (the key of
  the distance, as `garmin-shoes_2024-01-05_2024-12-31_dist.svg`, never the
  names of the shoes). The words of the conditions are never in the name of
  the file either.
- The picture holds the headings of the panels with the keys of their lines,
  the charts, the time axis, and a line under them (the period, the grouping,
  the activity types counted, the conditions where there are some, and the
  name and version of this app; where the names could not be read, also that
  the words of the name were not used); in a comparison of years and in the
  other views, a title line, the
  legend of a calendar (the rule of its steps only), the words that the page
  shows under the points or the ranges, and a line of the years or race days
  compared or of the width of a range. A panel or a year without values goes
  in with the words that the page shows for it. By shoes, every panel goes in,
  also those scrolled out of the screen, with the time axis and the notes.
- The overview, the list, the buttons, the name of the folder of the output,
  the cross line (the vertical line at the period whose values are read), and
  the
  frames that show the day, point, or range chosen, with the readings of its
  values, never go in; the points, the bars, and the days themselves do, and
  the lines of the marks do where **Marks** puts them in.
- A year highlighted when comparing years goes in as it shows: the other years
  faint, and its name bold in the legend.
- **Save** hands the file to the browser as a download, which the browser
  saves where its settings say (usually your downloads, or where you choose if
  it asks each time). This app cannot know that it was saved, so the bar at
  the bottom says "The image file was handed to the browser. Look in your
  downloads." The picture shows dates and values (your personal data); nothing
  is sent anywhere.
- Where it cannot save, the window says why: a view, or every panel, shown as
  a table; numbers being read (the window says **Reading…**); numbers that
  stopped loading; for two items
  plotted or a distribution, a period without values to draw; by shoes, a
  period and types (and conditions) without an activity with shoes; a chart
  without room to be drawn (widen the window of the browser); or a panel
  chosen that no longer shows.
- When, at the press, the picture to save is no longer the one that the window
  showed, or the image could not be made, the window says so. Where it can no
  longer save at the press, it says the reason that it would show by itself,
  such as **Reading…**; those words go when the reason does. The focus stays on
  **Save** where it can still be pressed, and goes to the title of the window
  where it cannot; check the window, and press **Save** again when it can
  save.
- With **As on the screen** on a dark screen, the picture is dark. In forced
  colors (a contrast theme of Windows, for example), the picture takes the
  colors of the screen, whichever **Colors** gives.
- The window takes the focus on its title. Once **Save** hands the file to
  the browser, the window closes (where it cannot, the window stays open and
  says why). Esc, **Close**, or **Cancel** closes it without saving (**Close**
  and **Cancel** do the same). The focus then goes back to its **Save as
  image…**.

![Saving as an image: the window of Save as image… above the panels, with all the panels and the light colors chosen (synthetic data)](assets/gui-guide/view-save.en.png)

![A picture saved: the overlay of a comparison of years, saved as an SVG file and opened in a browser (this picture leaves out the line at the bottom of the image saved; synthetic data)](assets/gui-guide/view-save-picture.en.png)

### When the output changes while you look

- Each time it gives numbers, the view page checks that the output is as it
  was, and reads the output again where it changed (where the same output
  folder was normalized again, or only the file of the names,
  `normalized/activities.json`, changed). It also reads it again when the
  date changes (to leave out records dated after today, if any: a wrong date
  of a clock, for example, can make them). The page does not say that
  it read the output again, and the numbers already shown stay as they are.
  Where you normalize again while the view page is open, or the date
  changes, press the button of the period again on the panels (the same
  period will do), and they are of the output as it is now; open a comparison
  of years, a list, or the summary (all from 2.2.0) again as below (while
  comparing years, the buttons of the period are grayed).
- So right after you normalize again, or right after the date changes, the
  numbers of the panels and those of the years or the races in **Compare
  years** (also by race day), of the activities of a day, week, month, or year, and of the table
  of **Summary…** may not agree: one of them was counted before the output
  changed. Open the comparison again, open the list again, or open the
  summary again, and each counts again from the output as it is now.
- The other views from 2.2.0 (two items plotted, a distribution, and the
  shoes) may not agree with the panels in the same way. Back from another
  view, whether the panels are counted again goes as follows:
  - Where the period, the activity types, or the conditions were changed
    while it showed: they are counted again.
  - Where that view gave numbers of an output read again after the panels:
    they are counted again.
  - Otherwise: the panels keep their numbers, also where the output changed
    after the last numbers of that view. Where the numbers of the panels look
    old, press the button of the period again (the same period will do), and
    the panels count again from the output as it is now.
- From 2.2.1, where the page finds, as it gives numbers (when you press the
  button of the period again, for example), that the days, the activity types,
  or the like of the output have changed, it opens the output again by itself,
  as choosing the same output folder with **Choose another output…** does: the
  overview under the panels, the years that **Compare years** can choose, the
  days that **Custom range…** can choose, and the list of the activity types
  are then of the output as it is now. An enlarged panel and **Show as a
  table** on a panel are undone, and the years and the races chosen in
  **Compare years** are the first ones again. Where the output is read again
  with the same days and activity types (where only the date changed, for
  example), it is not opened again. The list of the activities of a day, week, month, or year
  does not notice that the output changed: open it again after the panels show
  new numbers.
- In 2.2.0, pressing the button of the period again does not renew the
  overview under the panels and the like: choose the same output folder with
  **Choose another output…** to open the output again (choosing the same
  output again in **Output to view** does not open it again). An enlarged
  panel and **Show as a table** on a panel are then undone, and the years and
  the races chosen in **Compare years** are the first ones again.

### What is remembered for the next time

This is for the next time that you open the view page, in this launch or in a
later one.

- Remembered: the items shown and their order (six at most; the same for every
  output), whether the item shelf is open, and the appearance (when **Light**
  or **Dark** is chosen); from 2.2.0, also the period, the grouping, the
  activity types counted, the layouts (those saved, and the one used last),
  the way and the month of [Compare years](#compare-years-from-220), what it
  compares by (the years or the race days) and the weeks of a span, whether
  **Show marks** is on, the two items plotted and the item of a distribution
  of [Other views](#other-views-from-220), and the
  [conditions](#conditions-from-220). The [marks](#marks-from-220) themselves
  are kept in the file of the marks. While no panel is left, neither that nor
  the period, the conditions, or another choice changed meanwhile is
  remembered: what was remembered before stays (the appearance, the layouts
  saved, and the marks are kept as ever). When another output has no value for
  an item shown, the second line of its panel says "There is no value in this
  period."
- When another output opens (from 2.2.0), a period such as **1 year** stays as
  it is. A period chosen with **Custom range…** keeps its days when it
  overlaps those of the output in part: the values and the charts count only
  the days of the output in it, and in **Summary…** the period before has as
  many days as the range chosen, and the values of a period that the output
  cuts are marked *, with a dash (—) for the difference. It becomes **All
  time** when it does not overlap them at all. The activity types counted are
  those remembered that the output has; when it has none of them, every
  running type in the output. The conditions stay as they are (where the names
  of the output cannot be read, the words of the name are not used).
- Not remembered: the output shown, the same scale, a panel enlarged, a table
  shown, full screen, whether years were compared, with the years or races
  chosen and the year highlighted, whether a list of activities was open,
  whether another view was shown, with the point, the range, or the month of
  the shoes chosen, whether the summary was open, and whether the window of
  saving as an image was open, with its choices. As the output shown is not
  remembered, the page opened from the bar at the bottom offers the latest
  output with the button of [Open the view page](#open-the-view-page).
- **Forget the remembered settings…** in the bar at the bottom of the
  normalization page forgets all of these, and also the Snapshot Store, the
  folder for the output, and the list of earlier outputs: the next launch goes
  as a first one ([Later launches](#later-launches)). Where the view page is
  open while they are forgotten, it shows what it shows (the conditions too),
  and remembers what it shows again at your next change. **Clear the
  conditions** is what clears the filter in use.

### Appearance

**Appearance** in the bar at the bottom of the normalization page and of the
view page chooses **Match this computer**, **Light**, or **Dark**. Both pages
use the same, and the next launch uses the last one chosen.
**Match this computer** uses the light or dark setting of the computer, as the
browser reports it; "(now …)" next to it says which one is in use. Some
browsers put their own setting of the colors first, so that it can differ from
the setting of the computer.

### Write the same numbers to a CSV file (command line)

The `series` command writes the numbers of the view page to a CSV file
(without the [conditions](#conditions-from-220) of the view page, which do not
apply to it). Run it in a new window of the terminal (the Terminal on macOS,
PowerShell on Windows), not in the one where the GUI runs. For example, the
distance and the resting heart rate of the last 3 years, by month:

macOS:

```bash
~/garmin-normalizer/bin/python -m garmin_running_data_normalizer series --run-output "/path/to/output" --output "/path/to/new-file.csv" --item dist --item rhr --period 3y --grain month
```

Windows PowerShell:

```powershell
& "$HOME\garmin-normalizer\Scripts\python.exe" -m garmin_running_data_normalizer series --run-output "C:\path\to\output" --output "C:\path\to\new-file.csv" --item dist --item rhr --period 3y --grain month
```

- `--run-output` is the folder of a normalized output;
  **Show the output folder** in the fourth box shows where it is. `--output` is the new CSV
  file. Put your own places in place of the `/path/to/…` of the example. The
  command writes nothing and stops when a file of that name is there already,
  or when the file would be inside the output.
- Only the cadence differs from the view page: the CSV file keeps it as
  recorded (of one foot), half of the steps per minute that the page shows.
- `--period 3y` is **3 years**, and `--grain month` is **Month**, of the view
  page; without `--period`, the period is **All time**, and without `--grain`,
  the grouping is **Auto**. The names of the items (`dist`, `rhr`, and so on)
  and every value are listed by this line (on Windows, run `series --help` in
  the way of the example above):

```bash
~/garmin-normalizer/bin/python -m garmin_running_data_normalizer series --help
```

- What the numbers leave out, such as records without a value, is not in the
  CSV file: the terminal shows it, as counts only, in lines that start with
  `about`. When you give the CSV file to another app or to an AI, give these
  lines with it.
- The CSV file holds your personal data, as the output does. On macOS and
  Linux, the other accounts of the computer cannot read it; on Windows, it
  takes the permissions of its folder. Before you give it to someone, take the
  same care as with the output.

### Quit from the view page

**Quit the app…** at the bottom of the view page quits the app, as **Quit** on
the normalization page does. Its question, **Quit this app?**, shows from
2.2.1 right above **Quit the app…**, ending where the button ends (across
the bar where a narrow window leaves too little room left of the button; in
2.2.0, at the left end of the bar at the bottom).
**Quit this app** quits it, and the other page says that the app has stopped;
**Keep using it**, or Escape, keeps the app. While a normalization runs, the
page says that the app cannot quit. Afterwards, you may close the tabs; to use
the app again, start it from the icon or with the command.

## Later launches

From the second launch on, the GUI uses the settings that it remembered.

- Once the first box has checked the Export, the second and the third box
  are set by themselves, in their order.
  - The second box is set if the Snapshot Store that the GUI remembered opens
    without a problem.
  - The third box is set if the folder for the output that the GUI
    remembered is there, or is the default place.
  - The summary of a box set this way ends with "(as last time)".
  - If you change a box, for example by opening another store, press
    **Use these settings** in it again before the run.
  - Without a remembered store, the second box asks to be set as on a first
    launch, so that no store is made unseen.
- **Show tips**, at the top right of the page, is on at the first launch and
  off at later launches, until you switch it; the GUI remembers your choice.
- Before you normalize, **Results by data family** shows the counts of the
  output before. After the run, the column **Since the output before** shows
  the change of each kind of data, and the fourth box says how many
  activities more or fewer there are. The change shows only when both
  outputs were normalized the same way (Snapshots, or this Export alone), by
  the same version of this app, and with the same timezone; otherwise a line
  says what differs.
- An output does not record its Snapshot Store: after you change the store,
  the change compares the outputs of the two stores as they are.

The outputs go by three names:

- The list of earlier outputs: the outputs that runs made, which the GUI
  remembers (the latest 10, newest first), without the output of the last
  run of this launch, which is offered on its own. **Output to view** of the
  view page, among others, offers them.
- The output before: the newest output of that list that can be read. The
  normalization page shows the change since this one. **Compare with the
  output before** of the view page compares the output shown with the readable
  output just before it (from 2.3.0).
- The latest output: the output that the view page offers to open, which is
  the one normalized in this launch, or, without one, the newest one of the
  list of earlier outputs.

The GUI remembers only these:

- Places: the Snapshot Store, the folder for the output, and the list of
  earlier outputs (the outputs that runs made, the latest 10). Only the
  places of the folders are kept, never what is in them. The places are
  remembered when a run makes its output, so that a place opened by mistake
  does not come back.
- Whether **Show tips** is on, the appearance (when **Light** or **Dark** is
  chosen), the language (from 2.4.0), and the items and the item shelf of the
  view page; from 2.2.0, also its period, grouping, activity types counted,
  layouts (those saved, and the one used last), how years are compared (the
  way, the month, by year or race day, and the weeks of a span), whether marks
  show, the two items plotted and the item of a distribution, and the
  conditions (the words of the name, the distance, and the duration).
- The timezone of the last run that made its output (from 2.2.0). At later
  launches, box 3 is set with it (**(as last time)**).
- The marks of the view page (from 2.2.0), in a file of their own.

The place of an Export, **Name of the new folder** in box 3, and the way to
normalize are not remembered (nor was the language, up to 2.3.0).

The file is `gui-settings.json` in the folder of the settings of this app,
`garmin-running-data-normalizer`; from 2.2.0, the marks of the view page are
in `gui-marks.json` in the same folder:

- On a Mac, in `Library/Application Support` in your home folder. To open
  it, open the **Go** menu of the Finder and hold down the Option key:
  **Library** shows.
- On Windows, in `LOCALAPPDATA`. Type `%LOCALAPPDATA%` in the address bar of
  File Explorer to open it.
- On Linux, in `XDG_STATE_HOME`, or `.local/state` in your home folder.

When a remembered place is not found, for example because it was moved or
its external disk is disconnected, its box turns red. The second box offers
**Open another store…**, **Look again**, and **Create a new store…**, and the
third box **Choose…** and **Look again**. Neither place is made again. Only
when the folder for the output is the default `GarminRunningData`, it is made,
if it is not there, when you normalize.

**Forget the remembered settings…** in the bar at the bottom asks first, and
then removes the file of the settings, never while a run is active; from
2.2.0, it also removes the file of the marks of the view page,
`gui-marks.json` in the same folder (the marks cannot be brought back). It
also forgets the appearance, the language, the items and the item shelf of
the view page, your layouts, the period, the grouping, the activity types
counted, how years are compared (the way, the month, by year or race day, and
the weeks of a span), whether marks show, the two items plotted and the item
of a distribution, and the timezone of the last run that made its output. It
also forgets the conditions of the view page (the words of the name, the
distance, and the duration). From 2.4.0 it forgets the language too: the
pages that are open keep theirs, and the next launch follows the browser. It
can be pressed only while there are remembered settings.
From 2.2.1, it also removes the half-written files that a write leaves when
this app stops in the middle of it (they hold a copy of the settings or the
marks), and it can be pressed while only such a file is there: one whose
launch has ended, or one older than ten minutes (on Windows, only one older
than ten minutes). One that another open launch of this app is writing at
that moment stays.
On Windows, for ten minutes after this app stopped in the middle of a write,
the half-written file stays. From 2.3.0, the bar then says so, and the button
can still be pressed: once ten minutes have passed, press it again (in 2.2.1,
the button could not be pressed until the page was loaded again).
The store and the outputs stay, and the next launch goes as a first launch; a
store that is not in the default place must then be opened again. When the
file cannot be read, the bar says so, and the launch goes as a first one.

## If something is wrong

**If something is wrong** is the last part of the fourth box. It is folded to
one line until you press it, and holds **Open “Questions” in Help**, the
check of an output, the Support Bundle, and the report on GitHub. For the red
boxes of a stop, see [When something goes wrong](#when-something-goes-wrong).

**Output to check** chooses the output of the check and of the Support
Bundle: **The output of this run**, or **An earlier output** from the list of
the outputs that the GUI remembers and that are still there, newest first, or
another folder with **Choose another output…** at the end of the list.
**Check the output** checks it as **Output check** does. An output that a
version before 1.4 made has none of the diagnostics of this version: use the
result in its `START_HERE.md`. An output that another version made cannot be
checked by this version; normalize again with this version.

**Make the Support Bundle** writes
`<output name>-support-bundle.zip`, as the `support-bundle` command does.
**Where the Support Bundle is saved** is next to the output folder by
default; **Choose…** picks another folder, which must exist and be outside
the output folder. The page shows the file and its place before you press
the button.

- It holds six summary files. It contains no rows of your records, paths, file
  names, identifiers, exact times, or coordinates. Nothing is uploaded.
- Review all six files before you share it. The counts in it can still show
  how much you use your device.
- An existing file with the same name is never replaced. Move or rename it,
  or choose another place.
- **Show where it is saved** shows the bundle in Finder on macOS and in File
  Explorer on Windows, and opens its folder with the file manager that
  `xdg-open` chooses on Linux.

For what the bundle contains, see
[v1.4 Export Evidence and Diagnostics](v1_4_diagnostics.md#support-bundle).
For where to ask, see [Support](../SUPPORT.md).

### Report a problem on GitHub

If the next step does not solve it, press **report it on GitHub** in the line
that ends the explanation of a stop, after the buttons that fix it, or
**Report on GitHub…** at the end of **If something is wrong**. Either opens
**If something is wrong** in the help panel with the values that go in the Bug
report form of the repository first: the title with the code, the part of the
page, the operating system and its version, the version of Python, the line
that `--version` prints, how this launch normalizes, the exit code, and the
code. No paths, names, counts, dates, times, or timezone go in.
**Open on GitHub** opens the form in a new tab of the browser; the values
reach GitHub then, and they are public only when you submit the report. If
you are not signed in to GitHub, its sign-in page comes first. When you
paste lines of the terminal in what happened, write other words in place of
names, as [Tell us when the GUI does not open](#tell-us-when-the-gui-does-not-open)
says. Write what happened yourself (in English or in Japanese), choose
whether the synthetic data shows the problem, and tick the four checks that
no personal data is in it. Do not attach any file.
Tell a vulnerability through the private channel instead, as
[Security](../SECURITY.md) says. When the GUI does not open, do as
[Tell us when the GUI does not open](#tell-us-when-the-gui-does-not-open)
says.

The help panel also links to the guides and other documents of the
repository at the tag of this version, and to the data management page of
Garmin. A link opens in a new tab only when you press it. In development,
the version keeps the name of the last release, so the links open the
documents of that release.

## Help and tips

**Help** at the top right opens the help panel at the right of the window. It
pushes the page aside instead of covering it, and has five parts:

- **How to use**: how to get the Export from Garmin, and the four boxes;
  press a step to light up its box. Its last step, **Read the result**,
  shows **Done** once **Open START_HERE.md**, under **Next** in the fourth
  box, has opened the file; opening it in another way does not mark it. It
  links to this guide and to Getting Started from Garmin Export.
- **Questions**: answers to common questions, such as whether the ZIP file
  can be used as it is, what this app remembers, and why a date can be one
  day off from Garmin Connect.
- **Words**: what normalization, a Snapshot, the Snapshot Store, and the
  other words of the page mean.
- **Use with AI**: how to use the output with an AI, with example questions
  that **Copy** copies: for this computer or an AI you trust, and one for an
  outside AI with the summary that can be given to an AI.
- **If something is wrong**: how to report a problem on GitHub, as
  [Report a problem on GitHub](#report-a-problem-on-github) says.

**Close** or Escape closes the panel.

**Show tips** at the top shows one line of tips under the heading of each
box. It is on at a first launch and off at later launches, until you switch
it; the GUI remembers your choice.

An information button next to what it explains, **About**,
**What is in it**, or **Meaning**, opens the explanation under it. It is at
how to normalize, the Snapshot Store, the place of the output, the timezone,
the summary for an AI, the exit code, and **If something is wrong**. The
explanation stays open until you press the button again or press Escape;
nothing opens when you only point at it. With a screen reader, the
explanation is read once when it opens, and focus stays on the button.

**Colors** under the boxes gives the five colors of the page: blue is what to
do now, or a task that is running; green is done or set; yellow is a warning,
which can be used but should be checked; red is a problem to fix; and gray is
absent or not yet, which is not a problem. Color is never the only sign: the
page says it in words too.

## When something goes wrong

When the page cannot go on, the box with the problem turns red and says what
happened, what to do next, and a code, and the line **Next:** points at that
box. A run that stops creates no output folder. Quote the code when you ask
for help. Do not attach your Export or output. The table follows the boxes,
from the first to the fourth, and then **If something is wrong**.

| Code | What happened | What to do |
|---|---|---|
| `PATH_NOT_ABSOLUTE` | The place is not a full path. | Choose it with a button that says Choose, or paste a place that starts with / on a Mac or Linux, or with a drive such as C:\\ on Windows. |
| `FOLDER_NOT_READABLE` | This app is not allowed to open this folder. | On a Mac, allow it when you are asked, or in System Settings > Privacy & Security. |
| `CHOOSER_BUSY` | Another dialog to choose is open. | Choose in it or close it, and press the button again. |
| `INPUT_ZIP_CORRUPT` | The Export ZIP file is damaged or incomplete. | Download the Export ZIP file again; if it is damaged again, request a new Export from Garmin. |
| `INPUT_MULTIPLE_EXPORTS` | The input holds more than one Export, or Exports of more than one account. | Select one Export to normalize. |
| `ACTIVITIES_NOT_FOUND` | The input holds no Activities file. | Select an Export that contains your Activities. |
| `INPUT_CHANGED` | The input changed while it was read. | Press Run normalization again when no other app changes the Export. |
| `SNAPSHOT_LABEL_EXISTS` | Another Snapshot in the store has this name. | Change the name of the Snapshot. |
| `SNAPSHOT_STORE_NOT_FOUND` | There is no Snapshot Store in the chosen folder. | Choose the folder of the store, or choose where to create a new one. |
| `SNAPSHOT_STORE_LOCKED` | The Snapshot Store has a lock file (.single-writer.lock): an import is running, or one stopped before it ended. | If no other normalization or snapshot command is running, check the box below and press Remove the lock file; only that file is removed, and the Snapshots stay. |
| `SNAPSHOT_STORE_PATH_TOO_LONG` | The paths inside the Snapshot Store would be too long for this computer. | Choose a store in a shorter folder, or on Windows turn on long paths. |
| `OUTPUT_EXISTS` | The output folder is there already. | Choose another name for the output. |
| `OUTPUT_NAME_INVALID` | The output folder name is too long or cannot be used on every system. | Choose a name of at most 200 bytes that does not start with a dot, end with a dot or a space, hold any of <>:"/\\\|?*, or name a device of Windows. |
| `OUTPUT_PARENT_NOT_WRITABLE` | This app cannot write in the folder for the output. | Choose another folder, or allow this app to write in it. |
| `OUTPUT_PATH_TOO_LONG` | The output path is too long. | Choose a shorter folder or name, or on Windows turn on long paths. |
| `TIMEZONE_INVALID` | The timezone is not an exact IANA timezone name. | Give an exact IANA timezone name, such as Asia/Tokyo or America/New_York. |
| `RUN_ACTIVE` | A normalization is running in another tab or window. | Wait for it to finish, or cancel it. |
| `OUTPUT_PUBLISH_FAILED` | The output could not be written. | Check the free space and the permissions of the folder for the output, and press Run normalization again. |
| `COMMAND_FAILED` | This app stopped unexpectedly while it did this. | Press the button again; if it stops again, please report the code. |
| `HANDOFF_INVALID` | The folder is not the output of a normalization, or the files of the output do not pass their checks. | Choose the folder of an output; if it is one, do not change its files, and normalize again into a new folder. |
| `OUTPUT_OTHER_VERSION` | The output was made by another version of this app, which this version cannot check. | Normalize again with this version into a new folder. |
| `SUPPORT_BUNDLE_EXISTS` | A file or a link is there already in the place of the Support Bundle. | Move or rename it, or choose another place, and press the button again. |

For other codes, follow the next step on the page. If it does not solve the
problem, see [Report a problem on GitHub](#report-a-problem-on-github).

A mix of Exports is told where it is: a mix in the input in the first box,
and in the second box an Export of another account than the Snapshots of the
store, or a store that holds the Exports of more than one account, each with a
next step of its own.

Use the GUI in one tab. Only one dialog to choose can be open at a time, for
all tabs: when another tab, or this page before you loaded it again, has one
open, the page says `CHOOSER_BUSY`; close that dialog and press the button
again. When two tabs choose at the same time, one of them can get no answer,
as if nothing was chosen; press its button again. A run that another tab
started shows in every tab, and another run cannot start until it ends
(`RUN_ACTIVE`).

If the page says that this app is not responding, the GUI may have stopped, for
example because the terminal window was closed, or because no page was open for
60 minutes. When the icon started it, double-click the icon again; when you
started it in the terminal, start it again with the same command; then open
the new address. Each launch has a new address and key.

## Stop the GUI

While you use the GUI, the terminal window (the window that the icon opened,
when the icon started the GUI) shows the address and seems to stand still.
That is as it should be.

- Choose **Quit** at the bottom of the page. It asks first, in the bar:
  **Quit this app?** Choose **Quit this app** to stop the GUI, or
  **Keep using it**, or press Escape, to go on. While the GUI stops, the bar
  says **Quitting this app…**; then the page says that the app has stopped
  and how to start it again, and you may close the tab. The outputs that
  you made stay as they are; after Quit, the buttons of the page no longer
  open them, so open them in Finder or File Explorer.
- **Quit the app…** at the bottom of the view page quits the app as well
  ([Quit from the view page](#quit-from-the-view-page)).
- You may instead press `Ctrl+C` in the terminal (the control key and C, on
  macOS too). When the icon started the GUI, its window is the terminal.
- Either way, when the GUI stops, the terminal shows "GUI stopped."; you
  may then close the window of the terminal (when the icon started the GUI
  on Windows, the window closes by itself).
- While a run is active, **Quit** is refused; cancel the run first. `Ctrl+C`
  cancels the run and then stops the GUI.
- A second `Ctrl+C` while the GUI stops a run does nothing; the GUI stops
  once the run has ended. When `Ctrl+C` cancels a run, the terminal shows what
  the command line shows for a cancelled command, a line that starts with
  `ERROR [RUN_CANCELLED`.
- For those who run the `gui` command from a script: it ends with exit code
  0 after **Quit**, or after `Ctrl+C` when no run is active, and with 130
  when `Ctrl+C` cancels a run. 130 is the code of a cancelled run, not an
  error of this app.
- When no page is open for 60 minutes and no run is active, the GUI stops by
  itself. Closing the browser tab does not stop it at once.

## Remove this app

When you no longer use this app, clean up in this order. To update to a new
version, you do not need to remove anything.

1. When you changed the places of the Snapshot Store or the folder for the
   output, write down the places that boxes 2 and 3 show: once the
   remembered settings are forgotten, the page no longer shows them.
2. To remove what the GUI remembers too, choose
   **Forget the remembered settings…** in the bar at the bottom of the
   normalization page before you stop the GUI. The Snapshot Store and the
   outputs stay.
3. Stop the GUI ([Stop the GUI](#stop-the-gui)).
4. Move these to the Trash (the Recycle Bin on Windows):
   - The folder `garmin-normalizer` in your home folder: the virtual
     environment that the line in
     [Install Python and this app](#install-python-and-this-app) made. This
     app is in it. It is not `GarminRunningData`, which holds your personal
     data (step 5). When you installed this app in another way, there is no
     such folder: `pip uninstall garmin-running-data-normalizer` removes this
     app instead.
   - The icon, if one was made: on macOS, **Garmin Running Data Normalizer**
     on the desktop; on Windows, the shortcuts
     **Garmin Running Data Normalizer** on the desktop and in the Start menu.
     The one in the Start menu is in the folder that opens when you type
     `shell:programs` in the address bar of File Explorer. On Linux, no icon
     is made.
   - The folder of the settings, `garmin-running-data-normalizer`, if it is
     still there; its place is in [Later launches](#later-launches). Step 2
     usually removes this folder too; without step 2, the file of the
     settings is in it.
5. Move these to the Trash only when you no longer use them. They hold your
   personal data; keep them while you still use them.
   - The Snapshot Store, which holds the copies of your Exports, and the
     outputs: by default in `GarminRunningData` in your home folder, and in
     the places that you wrote down in step 1.
   - The Exports that you downloaded, the ZIP files and the folders extracted
     from them.
   - The CSV files that `series` wrote, if you made any.

On Windows, when the folder `garmin-normalizer` cannot be moved because it
is in use, wait a little, and choose **Try Again**.

You do not need to remove Python itself for this app, and other apps may use
it. To remove Python too, do as the documents of python.org say, for
[macOS](https://docs.python.org/3/using/mac.html) and for [Windows](https://docs.python.org/3/using/windows.html).

## Privacy

- Run-All output and the Snapshot Store contain your personal data. They stay
  on this computer unless you share them.
- The GUI sends nothing over the network by itself. It has no analytics,
  and the page loads nothing from outside the GUI. A link of the help panel
  opens a page in a new tab only when you press it, and **Open on GitHub**
  gives GitHub only the values that the page shows you first.
- The External-safe Pack and the Support Bundle are made for sharing, but
  review them before you do. The names of your Snapshots are never in them.
- The view page only reads an output (from 2.3.0, also FIT files in the
  Snapshot Store, when the laps of an activity are shown or the work laps of
  the shoes are counted), and sends no numbers anywhere. The CSV file of
  `series` holds values of the output.
- The remembered settings hold the names of places and of the items of the
  view page, and from 2.2.0 also the names of the layouts you saved, the days
  of a period chosen with **Custom range…**, the activity types counted, the
  words of the conditions of the view page, and the timezone. They stay on
  this computer, and are never in the Support Bundle. On a computer that
  others use, remove them with **Forget the remembered settings…**.
  A half-written file that a write leaves when this app stops in the middle of
  it holds a copy of them too; from 2.2.1, **Forget the remembered
  settings…** removes it with them (on Windows, once it is ten minutes old).
- The [marks](#marks-from-220) of the view page (from 2.2.0) hold your own
  words and events, so this app keeps them only in the file of the marks,
  `gui-marks.json`, never in an output, the Support Bundle, or the text of a
  report on GitHub (an image you save with [Saving as an
  image](#saving-as-an-image-from-220) shows them where you put them in, and
  by race day). **Forget the remembered settings…** removes them with the
  settings.
- [The activities of a day, week, month, or year](#the-activities-of-a-day-week-month-or-year-from-220) (from
  2.2.0) show the dates and times of the output on the page only, and are
  never written to a file.
- [Saving as an image](#saving-as-an-image-from-220) (from 2.2.0) writes the
  dates and values of what you see into an image file and hands it to the
  browser as a download; this app sends nothing anywhere. With the marks put
  in, and by race day, the names of the marks show too. The name of the file
  holds only dates (or years), the keys of the items, and (for a PNG, from
  2.3.0) its size. The images you saved are your own files:
  **Forget the remembered settings…** does not remove them.
- The names of the shoes of [By shoes](#by-shoes) (from 2.2.0) may be names
  you gave in Garmin. They show on the page and in a picture you save (the
  window says so before saving). This app writes them in no file name, log, or
  remembered setting.
- The names of the activities and the words of the
  [conditions](#conditions-from-220) (from 2.2.0) may be your own words. The
  names show only in the list of the activities of a day, week, month, or year
  and in the tables of [Compare with the output before](#compare-with-the-output-before-from-230)
  (from 2.3.0), and the view page writes them into no file. The words of the
  conditions show in the window, in
  the line under the filters, and in the line at the top of the full screen,
  and go into the remembered settings and into a picture you save (its line at
  the bottom; the window says so before saving). They are never in a log, an
  answer of an error, a file name, the Support Bundle, or the text of a report
  on GitHub. **Forget the remembered settings…** does not remove a picture you
  saved.

See [Security and Privacy Boundary](security_and_privacy_boundary.md).

## How the GUI is protected

- It listens on `127.0.0.1` only, so other computers cannot connect.
- Every request needs the key from this launch's address. Other programs and
  other accounts on the same computer cannot use the GUI without it.
- It uses no cookies, and it does not log requests or paths.

## Keyboard and screen readers

- Every control can be used with the keyboard, and the focus is always
  visible.
- Screen readers announce the stage of a run, a stalled run, a cancellation,
  and the end. Counts that change every second are not read out.
- When you set a box, the focus moves to the next box. When a run ends, the
  focus moves to the result heading, or when it stops, to the heading of the
  stop in its box, unless you have moved to another part of the page.
- The help panel stands beside the page; it is not a dialog. Opening it, or
  one of its parts, moves the focus to its heading, and Escape inside it
  closes it.
- From 2.3.0, the questions **Quit this app?** and **Forget the remembered
  settings?**, and the question of cancelling a normalization, close by
  Escape wherever the focus is while they show, as **Keep using it**,
  **Keep them**, and **Continue** do. Where two or more show, each Escape
  closes one: the one that holds the focus, else the one that opened last.
  Until 2.2.1, Escape closed one only while the focus was in it.
- On the view page, click a chart and press ← or → to move the vertical
  line: each panel shows its value at its top right. **Show as a table**
  shows the numbers of a panel as a table.
- The window of **Conditions…** (from 2.2.0) opens with the focus in **Words
  in the name** (in the least distance where the names of the output cannot be
  read). Tab moves from field to field, and Enter, or a value changed in a
  field before Tab moves on, applies them (never the Enter that confirms the input of
  an IME). Why a value cannot be used is read out in the window. Esc or
  **Close** goes back to **Conditions…**, as **Clear the conditions** in the
  line under the filters does ([Conditions](#conditions-from-220)).
- When comparing years (from 2.2.0), moving the line with ← → and the other
  keys reads out the period and the value of each year
  ([Compare years](#compare-years-from-220)). When comparing by race day, the
  button of a race tells its whole name and its days.
- The years in the legend of **Overlay** and **Running total** (from 2.2.0)
  are reached with Tab; Enter or Space highlights one, and pressing it again,
  or Esc on the chart or on a year in the legend, goes back ([Compare
  years](#compare-years-from-220)).
- In a calendar (from 2.2.0), Tab goes from strip to strip, and ← → (a week),
  ↑ ↓ (a day), and Home and End (the first and last day of the year in the
  output) read out the date, the day of the week, and the value; so does a
  strip that the focus comes to ([Calendar](#calendar)).
- A chart of a panel of training or of the running form (from 2.2.0) tells
  that Enter opens the list of the activities of a day, week, month, or year. Opened with Enter
  (or Space), the focus goes to the heading of the list, and how many
  activities came is read out; the buttons of the headings of the columns
  order it, and each heading tells the order it sorts by; Esc closes it, back
  to the chart
  ([The activities of a day, week, month, or year](#the-activities-of-a-day-week-month-or-year-from-220)).
- The top chart tells how many marks (from 2.2.0) are in its period, and the
  names and days of up to 10 ([Marks](#marks-from-220)).
- In **Other views** (from 2.2.0), Enter, Space, or ↓ opens the menu on its
  first item, ↑, ↓, Home, and End move in it, and Esc closes it, back to its
  button. In **Plot two items**, select the chart: ← and → (one point in the
  order of the dates and times) and Home and End choose a point and read out
  its date and time, its type, and its two values (and how many more have the
  same values). In **Distribution**, ← and → (those of no activity among them)
  and Home and End choose a range and read out the range and its activities.
  In **By shoes**, select a panel: ← and → (a month) and Home and End choose a
  month and read out the name of the shoes and the distance of the month.
  Where **By shoes** cannot be chosen, ↑ and ↓ stop on it and its reason is
  read out too; Enter and Space do nothing. Tab goes into the box of each
  table of **Show as a table**, which the arrow keys scroll ([Other
  views](#other-views-from-220)).
- In **Summary…** (from 2.2.0), the window takes the focus on its title; Tab
  goes to **Close** and to the table, which ↑ and ↓ scroll, and Esc closes it,
  back to its button ([Summary](#summary-from-220)).
- In **Save as image…** (from 2.2.0), the window takes the focus on its title;
  Esc, **Close**, or **Cancel** closes it, back to its button, as does handing
  the file to the browser; where it could not save, the window says why, and
  the focus stays on **Save** where it can still be pressed, or goes to the
  title of the window where it cannot ([Saving as an
  image](#saving-as-an-image-from-220)).

## The GUI and the command line

The GUI runs the same processing as the command line. For this Export only,
it is the same as this command:

```bash
garmin-running-data-normalizer run-all --input /path/to/export --output /path/to/new-output --timezone Asia/Tokyo
```

To import the Export into the Snapshots and normalize them together:

```bash
garmin-running-data-normalizer snapshot register --store /path/to/store --input /path/to/export --label 2030-01-01 --requested-at 2030-01-01T02:00:00+00:00 --downloaded-at 2030-01-01T02:00:00+00:00 --observed-at 2030-01-01T02:00:00+00:00 --confirm-complete
garmin-running-data-normalizer snapshot run-all --store /path/to/store --output /path/to/new-output --timezone Asia/Tokyo
```

Normalizing the existing Snapshots again runs the second command alone. With
the summary for an AI, each run adds `--external-safe-pack`.

The page gives the download time as all three times of the Export,
`--requested-at`, `--downloaded-at`, and `--observed-at`. The command line
takes each of them, so one store can hold Snapshots that the command line
imported with the time when the Export was requested from Garmin, and
Snapshots that the page imported with the time of the download. The
Snapshots are in the order of their times of `--observed-at`, which are the
download times for those that the page imported. The page also checks the
name of the Snapshot before it reads the Export, and stops for a name that
the store has; the command line reads the Export first, and an Export that
the store holds already adds no Snapshot, under any name.

A store that the page made can be used with the command line as it is,
without `snapshot init`. The page reads a store as these commands do, and
removes its lock file as `snapshot unlock` does:

```bash
garmin-running-data-normalizer snapshot status --store /path/to/store
garmin-running-data-normalizer snapshot verify --store /path/to/store
garmin-running-data-normalizer snapshot unlock --store /path/to/store --confirm-no-other-command
```

The check of the Export, the output check, and the Support Bundle are these
commands:

```bash
garmin-running-data-normalizer doctor --input /path/to/export
garmin-running-data-normalizer validate-handoff --input /path/to/output
garmin-running-data-normalizer doctor --run-output /path/to/output
garmin-running-data-normalizer support-bundle --run-output /path/to/output --output /path/to/support-bundle.zip
```

Without conditions, the view page shows the numbers that this command writes to a CSV file
([Write the same numbers to a CSV file (command line)](#write-the-same-numbers-to-a-csv-file-command-line)):

```bash
garmin-running-data-normalizer series --run-output /path/to/output --output /path/to/new-file.csv
```

The command line takes every place as an argument and has no default place.
It remembers nothing between commands and shows no change since an earlier
output; the `run_summary.json` of each output holds its counts. Use it for
automation.
