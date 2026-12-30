# 🍛 Curry.AC Menu

**An Android/Meta Quest development and customization project for Animal Company VR.**

![Project](https://img.shields.io/badge/Project-Curry.AC-red)
![Platform](https://img.shields.io/badge/Platform-Meta%20Quest%203S-black)
![Language](https://img.shields.io/badge/Tools-Python%20%7C%20Android-blue)
![Status](https://img.shields.io/badge/Status-Development-orange)

---

## 1. Project Overview

Curry.AC Menu is a proposed customizable developer and utility menu for the Animal Company VR ecosystem.

The project targets:

- Meta Quest 3S
- Android-based Quest applications
- PC-assisted development
- Shareable installation packages
- Python development utilities

**Important:** This repository starts as a development specification. It is not yet a working Animal Company game modification. Actual in-game integration requires an authorized modding interface or cooperation from the game developer.

## 2. Planned Features

### Dashboard
- Modern dark interface.
- Red and black color scheme.
- Feature navigation.
- Version information.
- Configuration management.
- Developer information.

### Developer Mode
- Developer settings panel.
- Diagnostic information.
- Configuration editor.
- Debug logging.
- Installation status.
- Compatibility checks.
- Export and import settings.

Developer Mode in Curry.AC is separate from Meta's official headset Developer Mode.

### Customization
- Menu themes.
- Button customization.
- Adjustable interface size.
- Toggleable visual preferences.
- Saved configurations.

### Utility Center
- Performance diagnostics.
- Log viewer.
- Error reporting.
- Configuration backup.
- Update notifications.
- Version checker.

### Security Center
- Permission inspection.
- Input validation.
- Secure configuration storage.
- Dependency checks.
- Privacy protection.

Features that affect other players, manipulate multiplayer servers, or bypass game security are outside the project scope.

## 3. Technical Architecture

| Component | Technology |
|---|---|
| Development automation | Python |
| Android application | Kotlin |
| Android interface | Android UI |
| Optional game integration | Authorized game-supported API |
| PC development | Android Studio |
| Distribution | APK and ZIP |

Python will handle project automation and packaging tools. Kotlin will handle the standalone Android application.

A game-integrated interface requires an officially supported integration mechanism.

## 4. Project Structure

```text
Curry.AC-Menu/
│
├── README.md
│
├── python/
│   ├── main.py
│   ├── config.py
│   └── package.py
│
├── android/
│   ├── app/
│   │   └── src/
│   │       └── main/
│   │           ├── java/
│   │           ├── res/
│   │           └── AndroidManifest.xml
│   └── build.gradle
│
├── documentation/
│   ├── INSTALLATION.md
│   ├── FEATURES.md
│   └── TROUBLESHOOTING.md
│
├── assets/
│   ├── icons/
│   └── themes/
│
├── screenshots/
│
└── LICENSE
```

## 5. Installation Requirements

### Required equipment

- Meta Quest 3S.
- USB-C data cable for PC-assisted installation.
- Meta Horizon mobile application.
- Meta Developer account.
- Android Studio for Android builds.

### Enable Meta Developer Mode

1. Open the Meta Horizon app.
2. Select your paired headset.
3. Open Headset Settings.
4. Select Developer Mode.
5. Enable Developer Mode.
6. Follow the headset's USB debugging instructions when connecting to a PC.

Developer Mode availability has account and device requirements.

## 6. Building the Project

### PC installation

1. Install Android Studio.
2. Download or clone the Curry.AC Menu repository.
3. Open the Android project.
4. Install the required Android SDK components.
5. Build the Android application.
6. Test the application on your Quest 3S.
7. Generate a release APK.

Example build command for a configured Gradle project:

```bash
./gradlew assembleDebug
```

The generated APK can be installed using:

```bash
adb install app-debug.apk
```

These commands assume that the Android project has been implemented and configured.

## 7. Phone-Only Development

A phone can be used to:

- Edit Python files.
- Edit documentation.
- Manage project files.
- Upload source code.
- Share ZIP packages.
- Manage GitHub repositories.

However, a complete Android build is best performed with Android Studio on a PC. Phone-only installation and building depend on compatible mobile development tools.

## 8. Sharing With Friends

The project will support two distribution formats:

**Source package**

```text
Curry.AC-Menu-Source.zip
```

Contains:
- Python source files.
- Android project.
- Documentation.
- Images and assets.
- Build instructions.

**Android installation package**

```text
Curry.AC-Menu.apk
```

Contains the compiled Android application once implemented and tested.

Your friend can download the source ZIP on their PC, open the project in Android Studio, and build it.

Each Quest user must configure their own headset for sideloading.

Never distribute private signing keys or passwords inside the ZIP.

## 9. Compatibility

Target device: Meta Quest 3S.

Target platform: Meta Horizon OS / Android.

Compatibility with Animal Company updates must be independently tested.

The December 26, 2026 update is a target version, not a verified compatibility result.

The project must not claim compatibility until testing has been completed.

## 10. Development Roadmap

- [ ] Create the project repository.
- [ ] Build the Python development utilities.
- [ ] Create the Android application.
- [ ] Design the red-and-black interface.
- [ ] Implement the developer dashboard.
- [ ] Implement customization settings.
- [ ] Implement diagnostics.
- [ ] Add configuration export/import.
- [ ] Test on Meta Quest 3S.
- [ ] Package the source ZIP.
- [ ] Generate and test the release APK.
- [ ] Document verified game integration, if authorized.

## 11. Responsible Usage

Curry.AC Menu is intended for authorized development, customization, and testing.

It must not be used to compromise accounts, disrupt multiplayer services, access private information, or bypass security protections.

Users should respect Animal Company and Meta's applicable terms and policies.

## 12. Project Status

**Current status: Documentation and architecture specification.**

The README describes the planned project. A working APK, game integration, and verified compatibility have not yet been produced.

---

**Curry.AC Menu**  
*Built for developers. Designed for Quest.*

Version: 1.0.0  
Platform: Meta Quest 3S  
Development language: Python / Kotlin
