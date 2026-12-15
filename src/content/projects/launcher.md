---
# REQUIRED FIELDS (validated by src/content.config.ts)
title: "Launcher"
summary: "A mechanism to launch balls for an FRC competition."
date: 2026-12-14
# Must be one of: "Embedded" | "Robotics" | "Software" | "Mechanical" | "CAD" | "Other"
category: "Robotics"
# Must be one of: "Deployed" | "In Progress" | "Archived"
status: "Deployed"
stack: ["CAD", "Actuator", "Motor Control"]

# OPTIONAL FIELDS (delete or leave commented out if not applicable)
# repoUrl: "https://github.com/simonmclaurin/repo-name"
featured: false
---

## Project Goal
The goal of this project was to design a launcher for my FRC team for the 2026 competition that could adjust angle and RPM of flywheels to adjust trajectory.

## Project Overview
Started with the 'Launcher In a Box' from AndyMark as a base and modified the design to work with my planned mechanism. Made the plate a bit larger and added space for intake wheels to make the launcher more reliable, as well as a partial gear on the side to allow the launcher to tilt.

## Specifications
- HARDWARE: Side plates designed in CAD and machined from polycarbonate using a CNC router. Used 3 NEO brushless motors for flywheel, upper intake, and angle, and a NEO 550 brushless motor for the lower intake.
- SOFTWARE: Software was written in java using WPILib (the library used for FRC software). Used a PID feedback loop on top of a base feed forward for both RPM and launcher angle.

## Potential Future Improvements
- Could potentially be improved by adding a limit switch for better and more consistent calibration.