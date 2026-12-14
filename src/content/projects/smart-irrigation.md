---
title: "9-Station ESPHome Irrigation Controller"
summary: "Custom ESP32 controller replacing an old Hunter controller with Home Assistant/HomeKit integration."
date: 2026-12-11
category: "Embedded & PCB"
status: "Deployed"
stack: ["KiCad", "ESP32", "ESPHome", "Home Assistant"]
featured: true
image: ../../assets/sprinkler-controller.image.1.JPEG
imageAlt: "Custom 9-station irrigation controller with LCD, rotary encoder and relay board"
video: /media/sprinkler-controller.mp4
---

## Project Overview
Replaced an old Hunter irrigation controller with a custom 9-station relay based controller wired directly into existing 26V AC valves, integrated locally into Home Assistant and Apple HomeKit.

## Specifications
- SOFTWARE: ESPHome YAML configuration with zone timeouts and built in diagnostics.
- HARDWARE: Uses ESP32 board for control, a 1.3in LCD with 3 buttons and a rotary encoder for local UI, and 9 relays for zone controls. Separate fuse and separate power supply for high voltage and low voltage components.

## Potential Future Improvements
- Wireless Sensors: Arduino Uno R4 WiFi flow and pressure sensors to detect leaks or faulty valves