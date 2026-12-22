---
title: NexScreen
description: Turns your Android tablet or phone into a second monitor for Windows, over USB or WiFi, with touch and pen support.
---

## The problem

Windows does not see your tablet as just another screen, and the usual solutions ask you to install drivers and apps separately, build up lag or drop the connection halfway.

NexScreen makes Windows see your tablet (or phone) as **one more screen**: drag windows onto it, use it with your fingers or the pen, and unplug it without leaving windows stranded. No accounts, no server and no setup: plug in the tablet and it works.

## What it does

- **A real monitor:** adds a virtual display with the device's native resolution and refresh rate (60, 90 or 120 Hz), skipping the camera area on phones and with a Windows scale chosen for its screen. It can be placed left, right, above or below like any monitor, and can also mirror an existing one.
- **Touch and pen:** a tap is a click and two fingers scroll and zoom. The S Pen reaches Windows as a real pen: pressure, tilt, side button and palm rejection.
- **Zero-setup USB:** when the tablet is plugged in, NexScreen installs the app, opens it and connects; it also updates it when a new version is available.
- **Encrypted WiFi:** the tablet finds the PC on the network, traffic is encrypted with TLS and each device is paired once with a 6-digit code.
- **Low latency:** custom capture pipeline without ffmpeg: Desktop Duplication, GPU color conversion and hardware H.264 (NVENC, Quick Sync or AMF), with hardware decoding on the device. It sustains the 90 fps of the development tablet and up to 120 if the screen allows it; ffmpeg remains as a fallback.
- **Adapts to the network:** if WiFi gets congested it lowers quality instead of building up lag, and recovers on its own. If the image arrives corrupted, it requests a full frame and rebuilds in under a second.
- **Looks after itself:** tray icon, start with Windows and automatic updates from GitHub (can be turned off).

## How it works

The Windows host (**C# / .NET 8**) captures and encodes the desktop; the Android app (**Kotlin**) decodes, draws and sends touch and pen back as a pointer. On connect it adds a virtual monitor with the native resolution (Windows CCD API) and removes it on disconnect.

- Over USB, the PC sets up an `adb reverse` tunnel; over WiFi, the tablet finds the PC with a UDP broadcast.
- If Windows interrupts the capture (rearranging displays, UAC), it restarts without dropping the connection.
- The installer (Inno Setup) shows what changes on the system before installing, and the only internet connection is the optional update check.
