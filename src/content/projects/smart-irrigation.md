---
title: "Smart Irrigation Controller"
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

## Project Goal
The goal of this project was to create an irrigation controller that could connect to smart home ecosystems like alexa and google home but also homekit, and have at least 7 zones, without costing over $200, and allow additional features like not watering if rain is expected later in the day.

## Project Overview
Replaced an old Hunter irrigation controller with a custom 9-station relay based controller wired directly into existing 26V AC valves, integrated locally into Home Assistant and Apple HomeKit.

## Specifications
- SOFTWARE: ESPHome YAML configuration with zone timeouts and built in diagnostics.
- HARDWARE: Uses ESP32 board for control, a 1.3in LCD with 3 buttons and a rotary encoder for local UI, and 9 relays for zone controls. Separate fuse and separate power supply for high voltage and low voltage components. The hardware was built with a separate high voltage switching board and a low voltage board built around the ESP32 microcontroller (which has built in Wi-Fi and bluetooth support)

## Potential Future Improvements
- Wireless Sensors: Arduino Uno R4 WiFi flow and pressure sensors to detect leaks or faulty valves