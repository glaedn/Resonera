const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;

// High-fidelity HTML containing the fully interactive 5-screen client application
const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Resonera - Magical Instrument Prototype</title>
  <style>
    :root {
      --surface-void: #09070f;
      --surface-night: #0d0a14;
      --surface-panel: rgba(25, 20, 35, 0.65);
      --surface-panel-strong: #1a1426;
      --surface-archive: #231d2f;
      --text-primary: #f5ebe0;
      --text-secondary: #a9a2b5;
      --text-tertiary: #726a80;
      --tone-resonance: #a855f7;
      --tone-harmonics: #c084fc;
      --tone-insight: #fbbf24;
      --tone-essence: #38bdf8;
      --tone-growth: #10b981;
      --tone-memory: #14b8a6;
      --tone-gateway: #6366f1;
      --tone-success: #84cc16;
      --tone-danger: #ef4444;
      --font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      user-select: none;
    }

    body {
      background-color: var(--surface-void);
      color: var(--text-primary);
      font-family: var(--font-family);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* Mobile Shell Scaffold Container */
    .mobile-shell {
      width: 100%;
      max-width: 480px;
      height: 900px;
      background-color: var(--surface-night);
      border-radius: 40px;
      border: 3px solid #1a1426;
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.9), 0 0 0 10px #151020;
      position: relative;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    /* Notch Indicator */
    .notch {
      width: 150px;
      height: 25px;
      background-color: #1a1426;
      border-bottom-left-radius: 15px;
      border-bottom-right-radius: 15px;
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      z-index: 999;
    }

    /* Screen Content Base Scaffolds */
    .screen {
      flex: 1;
      padding: 30px 20px 180px 20px;
      overflow-y: auto;
      display: none;
      opacity: 0;
      transition: opacity 0.25s ease-in-out;
    }

    .screen.active {
      display: block;
      opacity: 1;
    }

    /* Hide scrollbars elegantly */
    .screen::-webkit-scrollbar {
      display: none;
    }

    /* Header Profile Info */
    .profile-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 15px;
      margin-bottom: 20px;
    }

    .profile-info-row {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .avatar-circle {
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background: rgba(168, 85, 247, 0.15);
      border: 1.5px solid var(--tone-resonance);
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 26px;
    }

    .profile-text .name {
      font-size: 20px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .profile-text .title {
      font-size: 11px;
      font-weight: 600;
      color: var(--tone-resonance);
      letter-spacing: 0.5px;
      margin-top: 1px;
    }

    .profile-text .role {
      font-size: 9px;
      color: var(--text-tertiary);
      margin-top: 1px;
    }

    .quiet-toggle {
      display: flex;
      align-items: center;
      gap: 6px;
      background: var(--surface-panel-strong);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 8px;
      padding: 6px 10px;
      font-size: 10px;
      cursor: pointer;
      color: var(--text-secondary);
      font-weight: 600;
    }

    .quiet-toggle.active {
      background: rgba(168, 85, 247, 0.2);
      border-color: var(--tone-resonance);
      color: var(--text-primary);
    }

    /* Resources Row */
    .resources-row {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 8px;
      margin-bottom: 20px;
    }

    .resource-chip {
      background-color: var(--surface-panel-strong);
      border: 1px solid rgba(255, 255, 255, 0.04);
      border-radius: 12px;
      padding: 6px 4px;
      text-align: center;
      box-shadow: 0 4px 6px rgba(0,0,0,0.15);
    }

    .resource-chip .icon-circle {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      margin: 0 auto 4px auto;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .resource-chip.resonance .icon-circle { background-color: rgba(168, 85, 247, 0.15); color: var(--tone-resonance); }
    .resource-chip.harmonics .icon-circle { background-color: rgba(192, 132, 252, 0.15); color: var(--tone-harmonics); }
    .resource-chip.insight .icon-circle { background-color: rgba(251, 191, 38, 0.15); color: var(--tone-insight); }
    .resource-chip.essence .icon-circle { background-color: rgba(56, 189, 248, 0.15); color: var(--tone-essence); }

    .resource-chip .val {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .resource-chip .label {
      font-size: 9px;
      color: var(--text-tertiary);
      margin-top: 1px;
    }

    /* Resonance/Harmony Meter */
    .resonance-meter-box {
      background: var(--surface-panel);
      border: 1px solid rgba(168, 85, 247, 0.15);
      border-radius: 16px;
      padding: 12px;
      margin-bottom: 20px;
    }

    .meter-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 11px;
      font-weight: 600;
      margin-bottom: 8px;
    }

    .meter-title {
      display: flex;
      align-items: center;
      gap: 6px;
      color: var(--text-primary);
    }

    .meter-values {
      color: var(--tone-resonance);
    }

    .meter-track {
      height: 6px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 3px;
      overflow: hidden;
      position: relative;
    }

    .meter-bar {
      height: 100%;
      background: var(--tone-resonance);
      border-radius: 3px;
      width: 75%;
      transition: width 0.5s ease-in-out;
      position: relative;
    }

    .meter-bar::after {
      content: '';
      position: absolute;
      top: 0; right: 0; bottom: 0;
      width: 15px;
      background: #ffffff;
      opacity: 0.4;
    }

    .meter-footer {
      font-size: 9px;
      color: var(--text-tertiary);
      font-style: italic;
      margin-top: 6px;
    }

    /* Sections */
    .section-title {
      font-size: 15px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 12px;
      letter-spacing: 0.3px;
    }

    /* Active Thread Card */
    .active-thread-card {
      background: rgba(30, 24, 42, 0.7);
      border: 1px solid rgba(168, 85, 247, 0.25);
      border-radius: 20px;
      padding: 16px;
      margin-bottom: 20px;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .badge {
      display: flex;
      align-items: center;
      gap: 4px;
      background: rgba(168, 85, 247, 0.1);
      border-radius: 4px;
      padding: 3px 6px;
      font-size: 9px;
      color: var(--tone-resonance);
      font-weight: 700;
    }

    .status-label {
      font-size: 9px;
      font-weight: 700;
      border-radius: 4px;
      padding: 3px 6px;
    }

    .status-label.attuning { background: rgba(251, 191, 38, 0.1); color: var(--tone-insight); }
    .status-label.completed { background: rgba(132, 204, 22, 0.15); color: var(--tone-success); }

    .thread-title {
      font-size: 16px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 6px;
    }

    .thread-objective {
      font-size: 12px;
      color: var(--text-secondary);
      line-height: 18px;
      margin-bottom: 8px;
    }

    .thread-why {
      font-size: 10px;
      color: var(--text-tertiary);
      font-style: italic;
    }

    .card-divider {
      height: 1px;
      background: rgba(255, 255, 255, 0.05);
      margin: 12px 0;
    }

    .next-step-title {
      font-size: 11px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 4px;
    }

    .next-step-text {
      font-size: 12px;
      color: var(--text-secondary);
      margin-bottom: 12px;
    }

    .cta-btn {
      width: 100%;
      background-color: var(--tone-resonance);
      border: none;
      border-radius: 12px;
      padding: 12px;
      font-size: 12px;
      font-weight: 700;
      color: var(--text-primary);
      cursor: pointer;
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 6px;
      box-shadow: 0 4px 10px rgba(168, 85, 247, 0.3);
      transition: background 0.2s;
    }

    .cta-btn:hover {
      background-color: #9333ea;
    }

    /* Today's Threads Rows */
    .today-thread-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: var(--surface-panel-strong);
      border: 1px solid rgba(255, 255, 255, 0.04);
      border-radius: 12px;
      padding: 12px;
      margin-bottom: 8px;
    }

    .today-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .checkbox-icon {
      width: 18px;
      height: 18px;
      border-radius: 4px;
      border: 1.5px solid var(--text-tertiary);
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 10px;
    }

    .today-thread-row.completed .checkbox-icon {
      border-color: var(--tone-success);
      color: var(--tone-success);
    }

    .today-info .t-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .today-thread-row.completed .t-title {
      text-decoration: line-through;
      color: var(--text-tertiary);
    }

    .today-info .t-objective {
      font-size: 9px;
      color: var(--text-tertiary);
      margin-top: 1px;
    }

    .status-chip {
      font-size: 9px;
      font-weight: 700;
      border-radius: 4px;
      padding: 2px 6px;
    }

    .status-chip.success { background-color: rgba(132, 204, 22, 0.1); color: var(--tone-success); }
    .status-chip.pending { background-color: rgba(168, 85, 247, 0.1); color: var(--tone-resonance); }

    /* Map Neighborhood Card */
    .minimap-card {
      background: var(--surface-panel-strong);
      border-radius: 20px;
      padding: 16px;
      border: 1px solid rgba(255, 255, 255, 0.05);
      margin-bottom: 20px;
    }

    .minimap-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .expand-text {
      font-size: 11px;
      color: var(--tone-resonance);
      font-weight: 600;
      cursor: pointer;
    }

    .minimap-visual {
      height: 100px;
      background: #06050b;
      border-radius: 12px;
      position: relative;
      overflow: hidden;
      margin-bottom: 8px;
    }

    .mini-node {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      position: absolute;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 11px;
      border: 1.5px solid;
    }

    .mini-node.done { background-color: #112c1b; border-color: var(--tone-success); }
    .mini-node.block { background-color: #2e0821; border-color: var(--tone-danger); }

    .mini-path {
      position: absolute;
      width: 100px;
      height: 2px;
      background: rgba(239, 68, 68, 0.4);
      top: 50px;
      left: 120px;
      transform: rotate(12deg);
    }

    /* Chronicle Entries List */
    .chronicle-stream {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .chronicle-card {
      background: var(--surface-panel);
      border: 1px solid rgba(255, 255, 255, 0.02);
      border-radius: 12px;
      padding: 12px;
    }

    .chr-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 10px;
      font-weight: 700;
      margin-bottom: 4px;
    }

    .chr-title-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .chr-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }

    .chr-text {
      font-size: 11px;
      color: var(--text-secondary);
      line-height: 15px;
    }

    /* Navigation Bar */
    .nav-bar {
      height: 60px;
      background-color: var(--surface-void);
      border-top: 1px solid rgba(255, 255, 255, 0.05);
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      z-index: 900;
    }

    .nav-item {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: var(--text-tertiary);
      font-size: 9px;
      font-weight: 600;
      cursor: pointer;
      gap: 3px;
    }

    .nav-item.active {
      color: var(--tone-resonance);
    }

    /* Whisper Bar Footer overlay */
    .whisper-bar {
      position: absolute;
      bottom: 70px;
      left: 15px;
      right: 15px;
      height: 52px;
      background-color: rgba(26, 20, 38, 0.95);
      border-radius: 26px;
      border: 1px solid rgba(168, 85, 247, 0.3);
      padding: 0 16px;
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      z-index: 850;
      box-shadow: 0 -4px 15px rgba(0, 0, 0, 0.5);
    }

    .whisper-avatar-wrap {
      position: relative;
    }

    .whisper-avatar {
      font-size: 22px;
    }

    .whisper-dot {
      position: absolute;
      bottom: -1px;
      right: -1px;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: var(--tone-resonance);
      border: 1.5px solid var(--surface-night);
    }

    .whisper-text {
      flex: 1;
    }

    .whisper-role {
      font-size: 10px;
      font-weight: 700;
      color: var(--text-primary);
    }

    .whisper-prompt {
      font-size: 9px;
      color: var(--text-secondary);
      font-style: italic;
    }

    /* MAP SCREEN GRAPH SPECIFICS */
    .map-svg-box {
      background: #06050b;
      border: 1px solid rgba(168, 85, 247, 0.1);
      border-radius: 16px;
      padding: 10px;
      margin-bottom: 16px;
      display: flex;
      justify-content: center;
    }

    /* ATTUNEMENT SPECIFICS */
    .attr-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      margin-bottom: 16px;
    }

    .attr-card {
      background: var(--surface-panel);
      border: 1px solid rgba(255, 255, 255, 0.02);
      border-radius: 10px;
      padding: 6px;
      text-align: center;
      cursor: pointer;
    }

    .attr-card.selected {
      border-color: var(--tone-resonance);
    }

    .attr-name { font-size: 8px; font-weight: 700; color: var(--text-tertiary); }
    .attr-val { font-size: 16px; font-weight: 700; color: var(--text-primary); margin-top: 2px; }

    /* Branching tree representation */
    .tree-box {
      background: #050409;
      border-radius: 16px;
      padding: 15px;
      border: 1px solid rgba(168, 85, 247, 0.1);
      margin-bottom: 16px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
    }

    .tree-row {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
      width: 100%;
    }

    .tree-node {
      width: 54px;
      height: 54px;
      border-radius: 50%;
      border: 1.5px solid;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      cursor: pointer;
    }

    .tree-node.unlocked { background-color: #140d24; border-color: var(--tone-resonance); }
    .tree-node.locked { background-color: #08060c; border-color: rgba(255,255,255,0.05); color: var(--text-tertiary); }
    .tree-node.selected { border-color: #ffffff; border-width: 2px; }
    .tree-node-lbl { font-size: 7px; font-weight: 600; margin-top: 2px; }

    /* MODALS & OVERLAYS */
    .modal-overlay {
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background-color: rgba(9, 7, 15, 0.95);
      z-index: 1000;
      display: none;
      flex-direction: column;
      padding: 30px 20px;
      overflow-y: auto;
    }

    .modal-overlay.active {
      display: flex;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 15px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      padding-bottom: 8px;
    }

    /* Dialogue list inside Whisper Console */
    .chat-stream {
      flex: 1;
      overflow-y: auto;
      margin-bottom: 12px;
      display: flex;
      flex-direction: column;
      gap: 12px;
      padding-bottom: 20px;
    }

    .chat-stream::-webkit-scrollbar { display: none; }

    .msg-wrap {
      display: flex;
      flex-direction: column;
      margin-bottom: 4px;
    }

    .msg-kamiya-hdr {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 9px;
      font-weight: 700;
      color: var(--text-tertiary);
      margin-bottom: 3px;
    }

    .msg-bubble {
      max-width: 85%;
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 12px;
      line-height: 17px;
    }

    .msg-bubble.kamiya {
      background: var(--surface-panel);
      border: 1px solid rgba(168, 85, 247, 0.15);
      align-self: flex-start;
    }

    .msg-bubble.player {
      background: var(--surface-panel-strong);
      border: 1px solid rgba(255, 255, 255, 0.05);
      align-self: flex-end;
    }

    .msg-choices {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 8px;
      max-width: 85%;
    }

    .choice-card {
      background: rgba(168, 85, 247, 0.08);
      border: 1px solid rgba(168, 85, 247, 0.25);
      border-radius: 10px;
      padding: 10px;
      font-size: 11px;
      color: var(--text-primary);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .input-console {
      display: flex;
      align-items: center;
      background: var(--surface-void);
      border: 1px solid rgba(255, 255, 255, 0.05);
      border-radius: 20px;
      padding: 4px 10px;
      gap: 10px;
    }

    .input-console input {
      flex: 1;
      background: transparent;
      border: none;
      color: var(--text-primary);
      font-size: 12px;
      outline: none;
      padding: 8px 0;
    }

    .send-icon-btn {
      color: var(--tone-resonance);
      cursor: pointer;
      font-size: 16px;
    }

    /* FORM STYLING FOR COMPLETION SCREEN */
    .form-group {
      margin-bottom: 12px;
    }

    .field-lbl {
      font-size: 11px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 2px;
    }

    .field-sub {
      font-size: 8px;
      color: var(--text-tertiary);
      margin-bottom: 4px;
    }

    .form-group input, .form-group textarea {
      width: 100%;
      background: var(--surface-void);
      border: 1px solid rgba(255, 255, 255, 0.05);
      color: var(--text-primary);
      border-radius: 8px;
      padding: 8px 10px;
      font-size: 12px;
      outline: none;
    }

    .form-group textarea {
      height: 60px;
      resize: none;
    }

    .image-picker-btn {
      background: var(--surface-void);
      border: 1px dashed rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 12px;
      text-align: center;
      font-size: 11px;
      color: var(--text-secondary);
      cursor: pointer;
    }

    .image-picker-btn.active {
      border-color: var(--tone-success);
      background-color: rgba(132, 204, 22, 0.05);
      color: var(--tone-success);
    }

    .checkbox-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      cursor: pointer;
    }

    .checkbox-row .box {
      width: 16px;
      height: 16px;
      border-radius: 3px;
      border: 1.5px solid var(--text-secondary);
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 8px;
      margin-top: 2px;
    }

    .checkbox-row.active .box {
      border-color: var(--tone-resonance);
      background: rgba(168, 85, 247, 0.1);
      color: var(--tone-resonance);
    }

    .checkbox-row .lbl {
      font-size: 10px;
      color: var(--text-secondary);
      line-height: 14px;
    }

    /* UTILITY CLASSES */
    .flex-col { display: flex; flex-direction: column; gap: 10px; }
    .flex-row { display: flex; align-items: center; gap: 8px; }
    .bold { font-weight: 700; }
    .italic { font-style: italic; }
  </style>
</head>
<body>

  <div class="mobile-shell">
    <div class="notch"></div>

    <!-- ================= SCREEN A: HOME HUD ================= -->
    <div id="screen-home" class="screen active">
      <div class="profile-header">
        <div class="profile-info-row">
          <div class="avatar-circle">✨</div>
          <div class="profile-text">
            <div class="name">Cami</div>
            <div class="title">Silver Attuner</div>
            <div class="role">Weaver of Shared Intentions</div>
          </div>
        </div>
        <div id="quiet-toggle-btn" class="quiet-toggle" onclick="toggleQuietMode()">
          <span>🌙</span> <span id="quiet-toggle-lbl">Quiet Mode</span>
        </div>
      </div>

      <div class="resources-row" id="home-resources">
        <div class="resource-chip resonance">
          <div class="icon-circle">🌀</div>
          <div class="val" id="res-val-resonance">75</div>
          <div class="label">Resonance</div>
        </div>
        <div class="resource-chip harmonics">
          <div class="icon-circle">✨</div>
          <div class="val" id="res-val-harmonics">320</div>
          <div class="label">Harmonics</div>
        </div>
        <div class="resource-chip insight">
          <div class="icon-circle">🔮</div>
          <div class="val" id="res-val-insight">45</div>
          <div class="label">Insight</div>
        </div>
        <div class="resource-chip essence">
          <div class="icon-circle">🌿</div>
          <div class="val" id="res-val-essence">120</div>
          <div class="label">Essence</div>
        </div>
      </div>

      <div class="resonance-meter-box" id="home-meter">
        <div class="meter-header">
          <div class="meter-title">🌀 Alignment Resonance</div>
          <div class="meter-values" id="meter-lbl-val">75 / 100</div>
        </div>
        <div class="meter-track">
          <div class="meter-bar" id="meter-bar-fill" style="width: 75%;"></div>
        </div>
        <div class="meter-footer">Harmony Flow: Steady Alignment</div>
      </div>

      <!-- Hero Thread Card -->
      <div class="active-thread-card">
        <div class="card-header">
          <div class="badge">🌀 Active Luminous Thread</div>
          <div class="status-label attuning" id="active-thread-status">Attuning</div>
        </div>
        <div class="thread-title" id="active-thread-title">Aligning the Luminous Whispers</div>
        <div class="thread-objective" id="active-thread-objective">Synthesize research from stakeholder interviews and invite team members</div>
        <div class="thread-why">Why: Establishes our core roadmap in full alignment with civic goals.</div>

        <div class="card-divider"></div>

        <div class="next-step-title">Next Step Alignment:</div>
        <div class="next-step-text" id="active-thread-next-step">Compile the synthesis document and submit proof to Kamiya.</div>

        <button id="home-cta-btn" class="cta-btn" onclick="openCompletionModal()">
          <span>Attune Thread / Submit Echoes</span> <span>🌿</span>
        </button>
      </div>

      <!-- Persistent MiniMap Preview -->
      <div class="minimap-card">
        <div class="minimap-header">
          <div class="flex-row">
            <span>🗺️</span> <span class="bold" style="font-size: 13px;">Neighborhood Mini-Map</span>
          </div>
          <span class="expand-text" onclick="switchTab('map')">Expand Map →</span>
        </div>
        <div class="minimap-visual">
          <div class="mini-node done" style="top: 35px; left: 30px;">🏡</div>
          <div class="mini-path"></div>
          <div class="mini-node block" style="top: 55px; left: 160px;" id="mini-node-gateway">🗝️</div>
        </div>
        <div style="font-size: 10px; color: var(--text-secondary); line-height: 14px;">
          <div>• Active: Valley of Intention</div>
          <div id="mini-map-block-status">• Blocked: Echo Gateway (Requires Synthesis)</div>
        </div>
      </div>

      <!-- Today's Side Threads -->
      <div class="section-title" id="today-threads-lbl">Today's Side Threads</div>
      <div class="flex-col" id="today-threads-list" style="margin-bottom: 20px;">
        <div class="today-thread-row">
          <div class="today-left">
            <div class="checkbox-icon"></div>
            <div class="today-info">
              <div class="t-title">Attune Workspace</div>
              <div class="t-objective">Organize files and clean desktop</div>
            </div>
          </div>
          <span class="status-chip pending">Active</span>
        </div>
        <div class="today-thread-row completed">
          <div class="today-left">
            <div class="checkbox-icon">✓</div>
            <div class="today-info">
              <div class="t-title">Anchor Daily Intentions</div>
              <div class="t-objective">Write down 3 focus areas in the journal</div>
            </div>
          </div>
          <span class="status-chip success">Harmonized</span>
        </div>
      </div>

      <!-- Chronicle Beats -->
      <div class="section-title" id="chronicle-beats-lbl">Recent Chronicle Beats</div>
      <div class="chronicle-stream" id="home-chronicle-list">
        <div class="chronicle-card">
          <div class="chr-header">
            <div class="chr-title-row">
              <div class="chr-dot" style="background-color: var(--tone-growth);"></div>
              <span>Valley of Intention Attuned</span>
            </div>
            <span style="color: var(--text-tertiary);">Yesterday</span>
          </div>
          <div class="chr-text">Cami successfully anchored the first endeavor roadmap, aligning technical architecture with local civic values.</div>
        </div>
      </div>
    </div>


    <!-- ================= SCREEN C: EXPANDED MAP ================= -->
    <div id="screen-map" class="screen">
      <div class="header">
        <div style="display: flex; justify-content: space-between; align-items: center; width: 100%; margin-top: 15px;">
          <div>
            <h2 style="font-size: 18px;">Realm: Whispering Woods</h2>
            <div style="font-size: 11px; color: var(--text-secondary);">The primary workstream region of Cami's alignment journey.</div>
          </div>
          <div class="quiet-toggle" onclick="togglePlainGraph()">
            <span>🗺️</span> <span id="graph-toggle-lbl">Technical Graph</span>
          </div>
        </div>
      </div>

      <div class="progress-box" style="background: var(--surface-panel-strong); padding: 12px; border-radius: 12px; margin: 15px 0; border: 1px solid rgba(255,255,255,0.03);">
        <div style="display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 6px;">
          <span style="color: var(--text-secondary);">Region Harmonization Progress</span>
          <span class="bold" style="color: var(--tone-success);" id="region-progress-val">25%</span>
        </div>
        <div style="height: 6px; background: rgba(255,255,255,0.03); border-radius: 3px; overflow: hidden;">
          <div id="region-progress-fill" style="height: 100%; background: var(--tone-success); width: 25%; transition: width 0.3s;"></div>
        </div>
      </div>

      <div class="map-svg-box">
        <!-- High Fidelity SVG Map Component representing both Mystical and Plain modes -->
        <svg width="100%" height="240" viewBox="0 0 100 100" id="map-svg-element" style="background: #0a0812; border-radius: 12px; border: 1px solid rgba(255,255,255,0.03);">
          <!-- Connections/Paths -->
          <path id="path-1-2" d="M 20 70 Q 32 50, 45 50" stroke="#84cc16" stroke-width="1.5" fill="none" />
          <path id="path-2-3" d="M 45 50 Q 60 40, 75 35" stroke="#ef4444" stroke-width="1.5" fill="none" stroke-dasharray="2 2" />
          <path id="path-1-4" d="M 20 70 Q 25 50, 30 30" stroke="#38bdf8" stroke-width="1" fill="none" />

          <!-- Nodes rendering -->
          <!-- Node 1: Valley of Intention -->
          <g onclick="selectMapNode('node_1')">
            <circle cx="20" cy="70" r="5" fill="rgba(132, 204, 22, 0.2)" stroke="#84cc16" stroke-width="1.2" id="svg-node-1" />
            <circle cx="20" cy="70" r="2" fill="#84cc16" />
          </g>
          <!-- Node 2: Echo Gateway -->
          <g onclick="selectMapNode('node_2')">
            <circle cx="45" cy="50" r="6" fill="rgba(168, 85, 247, 0.2)" stroke="#ffffff" stroke-width="2" id="svg-node-2" />
            <circle cx="45" cy="50" r="2" fill="#a9a2b5" id="svg-node-dot-2" />
          </g>
          <!-- Node 3: Whispering Sanctum -->
          <g onclick="selectMapNode('node_3')">
            <circle cx="75" cy="35" r="5" fill="#15101a" stroke="#726a80" stroke-width="1.2" id="svg-node-3" />
            <circle cx="75" cy="35" r="2" fill="#726a80" />
          </g>
          <!-- Node 4: Essence Well -->
          <g onclick="selectMapNode('node_4')">
            <circle cx="30" cy="30" r="5" fill="rgba(56, 189, 248, 0.2)" stroke="#38bdf8" stroke-width="1.2" id="svg-node-4" />
            <circle cx="30" cy="30" r="2" fill="#38bdf8" />
          </g>
        </svg>
      </div>

      <div style="display: flex; justify-content: center; gap: 15px; font-size: 10px; margin-bottom: 15px;">
        <div class="flex-row"><div style="width: 8px; height: 8px; border-radius: 50%; background: var(--tone-success);"></div> Harmonized</div>
        <div class="flex-row"><div style="width: 8px; height: 8px; border-radius: 50%; background: var(--tone-resonance);"></div> Unlocked</div>
        <div class="flex-row"><div style="width: 8px; height: 8px; border-radius: 50%; background: var(--text-tertiary);"></div> Locked</div>
      </div>

      <!-- Node Detail Card -->
      <div id="map-node-detail-card" class="chronicle-card" style="background: rgba(30, 24, 42, 0.6); border: 1px solid rgba(255,255,255,0.05); padding: 15px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
          <span style="font-size: 9px; font-weight: 700; color: var(--text-tertiary);" id="map-detail-type">GATEWAY • UNLOCKED</span>
          <div style="background: rgba(239, 68, 68, 0.1); border-radius: 4px; padding: 2px 6px; font-size: 9px; color: var(--tone-danger); font-weight: 700;" id="map-detail-lock-badge">Blocked</div>
        </div>
        <h3 style="font-size: 16px; margin-bottom: 6px;" id="map-detail-name">Echo Gateway</h3>
        <p style="font-size: 12px; color: var(--text-secondary); line-height: 18px; margin-bottom: 12px;" id="map-detail-desc">Prerequisite checkpoint for collective coordination.</p>

        <div style="display: flex; gap: 20px; border-top: 1px solid rgba(255,255,255,0.03); padding-top: 10px;">
          <div>
            <div style="font-size: 8px; font-weight: 700; color: var(--text-tertiary);">TECHNICAL ID</div>
            <div style="font-size: 11px; color: var(--text-primary);" id="map-detail-id">node_2</div>
          </div>
          <div>
            <div style="font-size: 8px; font-weight: 700; color: var(--text-tertiary);">COORDINATES</div>
            <div style="font-size: 11px; color: var(--text-primary);" id="map-detail-coords">X: 45, Y: 50</div>
          </div>
        </div>
      </div>
    </div>


    <!-- ================= SCREEN D: ATTUNEMENT & CHARACTER ================= -->
    <div id="screen-attune" class="screen">
      <div class="tree-box" style="margin-top: 15px; background: var(--surface-panel-strong); border: 1px solid rgba(255,255,255,0.05);">
        <div class="avatar-circle" style="width: 70px; height: 70px; font-size: 36px; margin-bottom: 8px;">✨</div>
        <h2 style="font-size: 20px;" class="bold">Cami</h2>
        <div style="font-size: 12px; color: var(--tone-resonance);" class="bold">Silver Attuner</div>
        <div style="font-size: 10px; color: var(--text-tertiary);">Endeavor: "Resonera Technical Foundation"</div>
      </div>

      <!-- Attributes Grid -->
      <div class="section-title">Aligned Core Attributes</div>
      <div class="attr-grid">
        <div class="attr-card" onclick="selectAttribute('wisdom')">
          <div class="attr-name">WISDOM</div>
          <div class="attr-val">14</div>
        </div>
        <div class="attr-card" onclick="selectAttribute('empathy')">
          <div class="attr-name">EMPATHY</div>
          <div class="attr-val">18</div>
        </div>
        <div class="attr-card" onclick="selectAttribute('courage')">
          <div class="attr-name">COURAGE</div>
          <div class="attr-val">12</div>
        </div>
        <div class="attr-card selected" id="attr-card-focus" onclick="selectAttribute('focus')">
          <div class="attr-name">FOCUS</div>
          <div class="attr-val" id="attr-val-focus">16</div>
        </div>
        <div class="attr-card" onclick="selectAttribute('ingenuity')">
          <div class="attr-name">INGENUITY</div>
          <div class="attr-val">15</div>
        </div>
        <div class="attr-card" id="attr-card-insight" onclick="selectAttribute('insight')">
          <div class="attr-name">INSIGHT</div>
          <div class="attr-val" id="attr-val-insight">13</div>
        </div>
      </div>

      <!-- Attunement Tree -->
      <div class="section-title">Luminous Attunement Tree</div>
      <div class="tree-box">
        <div style="font-size: 10px; color: var(--text-tertiary); margin-bottom: 10px;">Tap nodes to allocate alignment or inspect evidence</div>

        <div class="tree-row">
          <div class="tree-node unlocked" id="tree-node-harmony" onclick="selectTreeNode('empathy')">
            <span>🌿</span>
            <div class="tree-node-lbl">Harmony</div>
          </div>
          <div class="tree-node unlocked" id="tree-node-root" onclick="selectTreeNode('root')">
            <span>🌀</span>
            <div class="tree-node-lbl">Weaver (Root)</div>
          </div>
          <div class="tree-node unlocked" id="tree-node-focus" onclick="selectTreeNode('focus')">
            <span>✨</span>
            <div class="tree-node-lbl">Focus</div>
          </div>
        </div>
        <div class="tree-row">
          <div class="tree-node locked" id="tree-node-wisdom" onclick="selectTreeNode('wisdom')">
            <span>📚</span>
            <div class="tree-node-lbl">Scribing</div>
          </div>
          <div class="tree-node locked" id="tree-node-courage" onclick="selectTreeNode('courage')">
            <span>🗝️</span>
            <div class="tree-node-lbl">Proponent</div>
          </div>
        </div>
      </div>

      <!-- Skill Details Card -->
      <div class="chronicle-card" style="background: rgba(30, 24, 42, 0.7); border: 1px solid rgba(168, 85, 247, 0.25); padding: 15px; margin-bottom: 20px;">
        <h3 id="skill-detail-title" style="font-size: 15px; margin-bottom: 4px;">Deep Crystalline Flow</h3>
        <div id="skill-detail-attr" style="font-size: 9px; font-weight: 700; color: var(--tone-resonance); margin-bottom: 8px;">AFFECTS ATTRIBUTE: FOCUS</div>
        <p id="skill-detail-desc" style="font-size: 11px; color: var(--text-secondary); line-height: 16px; margin-bottom: 12px;">Blocks notification noise and stabilizes momentum during complex coding sessions.</p>
        <div style="height: 1px; background: rgba(255,255,255,0.05); margin-bottom: 10px;"></div>
        <div id="skill-detail-provenance" style="font-size: 10px; color: var(--text-tertiary); font-style: italic;">PROVENANCE EVIDENCE: Acquired by completed steps in "Aligning the Luminous Whispers"</div>
      </div>

      <!-- Respec Action -->
      <button class="cta-btn" style="background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(239, 68, 68, 0.25); color: var(--tone-danger); box-shadow: none;" onclick="triggerRespec()">
        <span>Perform Attunement Respec (Reset Nodes)</span>
      </button>
    </div>


    <!-- ================= SCREEN E: THREADS CHECKLIST ================= -->
    <div id="screen-threads" class="screen">
      <div class="section-title" style="margin-top: 15px;">Current Campaign Thread</div>

      <div class="active-thread-card" style="margin-bottom: 15px;">
        <div class="card-header">
          <div class="badge">🌀 Civic & Technical Alignment</div>
          <div class="status-label attuning" id="threads-active-status">In Alignment</div>
        </div>
        <div class="thread-title">Aligning the Luminous Whispers</div>
        <div class="thread-objective">Synthesize research from stakeholder interviews and invite team members</div>
        <div class="thread-why">Why this matters: Establishes our core roadmap in full alignment with civic and technical goals.</div>

        <div style="margin-top: 15px; background: var(--surface-panel-strong); border-radius: 12px; padding: 12px; border: 1px solid rgba(255,255,255,0.03);">
          <div style="font-size: 11px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">Preparation Steps Required:</div>

          <div class="today-thread-row completed" style="padding: 8px 10px;">
            <div class="today-left">
              <div class="checkbox-icon">✓</div>
              <div style="font-size: 11px; color: var(--text-tertiary);" class="italic">Gather interview recordings</div>
            </div>
          </div>
          <div class="today-thread-row completed" style="padding: 8px 10px;">
            <div class="today-left">
              <div class="checkbox-icon">✓</div>
              <div style="font-size: 11px; color: var(--text-tertiary);" class="italic">Outline common developer pain points</div>
            </div>
          </div>
          <div class="today-thread-row" style="padding: 8px 10px; cursor: pointer;" onclick="completeStepThree()" id="step-three-row">
            <div class="today-left">
              <div class="checkbox-icon" id="step-three-check"></div>
              <div style="font-size: 11px; color: var(--text-secondary);" id="step-three-lbl">Upload final markdown summary and share link</div>
            </div>
            <span class="status-chip pending" id="step-three-chip" style="font-size: 8px;">Tap Done</span>
          </div>
        </div>

        <div style="display: flex; gap: 10px; background: var(--surface-archive); border: 1px solid rgba(255,255,255,0.05); border-radius: 12px; padding: 12px; margin-top: 12px; align-items: flex-start;">
          <span>🌿</span>
          <div>
            <div style="font-size: 11px; font-weight: 700; color: var(--text-primary);">Expected Echo Offering (Proof):</div>
            <div style="font-size: 9px; color: var(--text-secondary); line-height: 14px;">Markdown synthesis of findings + source codebase repository link.</div>
          </div>
        </div>

        <button id="threads-cta-btn" class="cta-btn" style="margin-top: 15px;" onclick="openCompletionModal()">
          <span>Prepare and Submit Echoes</span> <span>✓</span>
        </button>
      </div>

      <div class="section-title">Daily Personal Threads</div>
      <div class="flex-col">
        <div class="today-thread-row">
          <div class="today-left">
            <div class="checkbox-icon"></div>
            <div class="today-info">
              <div class="t-title">Attune Workspace</div>
              <div class="t-objective">Organize files and clean desktop</div>
            </div>
          </div>
          <span class="status-chip pending">Active</span>
        </div>
      </div>
    </div>


    <!-- ================= SCREEN F: JOURNAL & CHRONICLE ================= -->
    <div id="screen-journal" class="screen">
      <div class="section-title" style="margin-top: 15px;">Capture Reflection Draft</div>
      <div class="minimap-card" style="padding: 15px; margin-bottom: 15px;">
        <div style="font-size: 11px; color: var(--text-secondary); line-height: 15px; margin-bottom: 10px;">
          Capture learning discoveries, career insights, or decision rationales.
        </div>
        <textarea id="reflection-textarea" style="width: 100%; height: 70px; background: var(--surface-void); border: 1px solid rgba(255,255,255,0.05); color: var(--text-primary); border-radius: 8px; padding: 8px 10px; font-size: 12px; outline: none; margin-bottom: 10px;" placeholder="What did you learn today, or what decisions did you make?"></textarea>
        <button class="cta-btn" onclick="sealReflection()">
          <span>Seal Reflection in Chronicle</span>
        </button>
      </div>

      <div class="section-title">The Resonance Chronicle</div>
      <div class="chronicle-stream" id="journal-chronicle-stream">
        <!-- Dyn list -->
      </div>
    </div>


    <!-- ================= GLOBAL OVERLAY B: WHISPER CONSOLE ================= -->
    <div id="modal-whisper" class="modal-overlay">
      <div class="modal-header">
        <div class="flex-row">
          <span>🌀</span> <span style="font-size: 10px; font-weight: 700; color: var(--text-tertiary);">ACTIVE CONTEXT: ALIGNING THE LUMINOUS WHISPERS</span>
        </div>
        <span style="cursor: pointer; font-size: 18px;" onclick="closeWhisperModal()">✕</span>
      </div>

      <div class="chat-stream" id="whisper-chat-stream">
        <!-- Chat History -->
      </div>

      <div class="input-console">
        <span style="font-size: 14px;">🎤</span>
        <input type="text" id="whisper-chat-input" placeholder="Type or whisper your intent..." onkeypress="handleWhisperInput(event)" />
        <span class="send-icon-btn" onclick="sendUserWhisper()">🌀</span>
      </div>
    </div>


    <!-- ================= GLOBAL OVERLAY E: THREAD COMPLETION ================= -->
    <div id="modal-completion" class="modal-overlay">
      <div class="modal-header">
        <div class="flex-row">
          <span>🦉</span> <span style="font-size: 10px; font-weight: 700; color: var(--text-tertiary);">KAMIYA ENCOUNTER • THREAD TURN-IN</span>
        </div>
        <span style="cursor: pointer; font-size: 18px;" onclick="closeCompletionModal()">✕</span>
      </div>

      <div class="encounter-card" style="background: rgba(168, 85, 247, 0.05); border: 1px solid rgba(168, 85, 247, 0.25); border-radius: 16px; padding: 12px; margin-bottom: 15px; display: flex; gap: 12px;">
        <span style="font-size: 32px;">🦉</span>
        <div>
          <div style="font-size: 12px; font-weight: 700; color: var(--text-primary);">Kamiya • Lorekeeper Guide</div>
          <p style="font-size: 10px; color: var(--text-secondary); line-height: 15px; margin-top: 4px;">
            "The time has arrived, Attuner. Present your verified echoes to the collective loom, so that the Echo Gateway may resonate once more."
          </p>
        </div>
      </div>

      <div style="background: var(--surface-panel-strong); border-radius: 12px; padding: 12px; margin-bottom: 15px;">
        <div style="font-size: 8px; font-weight: 700; color: var(--text-tertiary);">ATTUNING THREAD:</div>
        <h4 style="font-size: 14px; margin-top: 2px;">Aligning the Luminous Whispers</h4>
        <div style="font-size: 10px; color: var(--text-secondary); margin-top: 2px;">Synthesize research from stakeholder interviews and invite team members</div>
      </div>

      <!-- Form Inputs -->
      <div style="background: var(--surface-panel); border-radius: 16px; padding: 15px; border: 1px solid rgba(255,255,255,0.03); margin-bottom: 15px;">
        <div class="form-group">
          <div class="field-lbl">Echo Notes & Summaries (Required)</div>
          <div class="field-sub">*Plain Label: Personal work summary and description of outcomes</div>
          <textarea id="completion-notes" placeholder="Describe your research outcomes and technical learnings..."></textarea>
        </div>

        <div class="form-group">
          <div class="field-lbl">Luminous Artifact Link (Required)</div>
          <div class="field-sub">*Plain Label: Source code repository, Pull Request, or document link</div>
          <input type="text" id="completion-link" placeholder="https://github.com/glaedn/Resonera/pull/1" />
        </div>

        <div class="form-group">
          <div class="field-lbl">Echo Image Capture (Optional)</div>
          <div class="field-sub">*Plain Label: Upload a screenshot or photo of completed work</div>
          <div id="screenshot-upload-box" class="image-picker-btn" onclick="toggleScreenshotAttached()">
            Capture / Select Screenshot Image
          </div>
        </div>

        <div class="form-group">
          <div class="field-lbl">Verification Policy Checklist</div>
          <div class="field-sub">*Plain Label: Verify that work matches acceptance criteria</div>
          <div id="criteria-checkbox-row" class="checkbox-row" onclick="toggleCriteriaCheckbox()">
            <div class="box"></div>
            <div class="lbl">I confirm the work has been completed in full compliance with the architecture and design systems guidelines.</div>
          </div>
        </div>
      </div>

      <div class="section-title">Expected Harmonization Payoffs</div>
      <div class="resources-row" style="margin-bottom: 15px;">
        <div class="resource-chip harmonics"><div class="val">+150</div><div class="label">Harmonics</div></div>
        <div class="resource-chip insight"><div class="val">+25</div><div class="label">Insight</div></div>
        <div class="resource-chip resonance"><div class="val">+15</div><div class="label">Resonance</div></div>
      </div>

      <button class="cta-btn" onclick="submitHarmonization()">
        <span>Attune & Harmonize Thread</span> <span>🌀</span>
      </button>
    </div>


    <!-- ================= PERSISTENT FOOTER OVERLAY: WHISPER BAR ================= -->
    <div id="home-whisper-bar" class="whisper-bar" onclick="openWhisperModal()">
      <div class="whisper-avatar-wrap">
        <span class="whisper-avatar">🦉</span>
        <div class="whisper-dot"></div>
      </div>
      <div class="whisper-text">
        <div class="whisper-role" id="whisper-bar-role">Kamiya • Lorekeeper</div>
        <div class="whisper-prompt" id="whisper-bar-prompt">"The Echo Gateway is quiet. Speak with me to attune..."</div>
      </div>
      <div class="flex-row">
        <span>🎤</span> <span style="color: var(--tone-resonance)">🌀</span>
      </div>
    </div>


    <!-- ================= GLOBAL BOTTOM TABS BAR ================= -->
    <div class="nav-bar">
      <div id="tab-home" class="nav-item active" onclick="switchTab('home')">
        <span>🏡</span>
        <span>Home</span>
      </div>
      <div id="tab-map" class="nav-item" onclick="switchTab('map')">
        <span>🗺️</span>
        <span>Map</span>
      </div>
      <div id="tab-threads" class="nav-item" onclick="switchTab('threads')">
        <span>🌀</span>
        <span>Threads</span>
      </div>
      <div id="tab-attune" class="nav-item" onclick="switchTab('attune')">
        <span>🔮</span>
        <span>Attune</span>
      </div>
      <div id="tab-journal" class="nav-item" onclick="switchTab('journal')">
        <span>📚</span>
        <span>Journal</span>
      </div>
    </div>

  </div>

  <script>
    // Unified interactive application state mirroring Zustand
    const state = {
      resources: { resonance: 75, harmonics: 320, insight: 45, essence: 120 },
      attributes: { wisdom: 14, empathy: 18, courage: 12, focus: 16, ingenuity: 15, insight: 13 },
      activeThread: { completed: false, stepThreeCompleted: false },
      nodes: {
        node_1: { id: 'node_1', name: 'Valley of Intention', type: 'sanctuary', status: 'completed', desc: 'Where goals take structured shape.', coords: 'X: 20, Y: 70' },
        node_2: { id: 'node_2', name: 'Echo Gateway', type: 'gateway', status: 'unlocked', desc: 'Prerequisite checkpoint for collective coordination.', coords: 'X: 45, Y: 50' },
        node_3: { id: 'node_3', name: 'Whispering Sanctum', type: 'sanctuary', status: 'locked', desc: 'The core locus of Kamiya wisdom.', coords: 'X: 75, Y: 35' },
        node_4: { id: 'node_4', name: 'Essence Well', type: 'resource', status: 'unlocked', desc: 'A node abundant in raw creative spark.', coords: 'X: 30, Y: 30' }
      },
      chronicle: [
        { title: 'Valley of Intention Attuned', text: 'Cami successfully anchored the first endeavor roadmap, aligning technical architecture with local civic values.', timestamp: 'Yesterday', tone: 'growth' },
        { title: 'Essence Well Cleared', text: 'Gathered core botanical sigil parameters, fueling the Design System draft.', timestamp: '3 days ago', tone: 'essence' }
      ],
      chat: [
        { sender: 'kamiya', role: 'Lorekeeper', text: 'Greetings, Cami. I have synthesized the current dependency graph. The Echo Gateway is currently silent, awaiting your interview summary before it can resonate.', choices: [
          { label: 'How can I clear the Echo Gateway?', action: 'ask_gate' },
          { label: 'Can we reframe this quest?', action: 'ask_reframe' }
        ]}
      ],
      quietMode: false,
      showPlainGraph: false,
      screenshotAttached: false,
      criteriaConfirmed: false
    };

    // Tab switcher
    function switchTab(tabId) {
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));

      const targetScreen = document.getElementById('screen-' + tabId);
      const targetTab = document.getElementById('tab-' + tabId);

      if (targetScreen && targetTab) {
        targetScreen.classList.add('active');
        targetTab.classList.add('active');
      }

      // Hide or show whisper bar on modal screens to preserve space
      const whisperBar = document.getElementById('home-whisper-bar');
      if (tabId === 'journal' || tabId === 'attune') {
        whisperBar.style.display = 'none';
      } else {
        whisperBar.style.display = 'flex';
      }
    }

    // Toggle Quiet Mode
    function toggleQuietMode() {
      state.quietMode = !state.quietMode;
      const btn = document.getElementById('quiet-toggle-btn');
      const lbl = document.getElementById('quiet-toggle-lbl');

      if (state.quietMode) {
        btn.classList.add('active');
        lbl.innerText = 'Focused';
        document.getElementById('home-resources').style.display = 'none';
        document.getElementById('home-meter').style.display = 'none';
        document.getElementById('today-threads-lbl').style.display = 'none';
        document.getElementById('today-threads-list').style.display = 'none';
        document.getElementById('chronicle-beats-lbl').style.display = 'none';
        document.getElementById('home-chronicle-list').style.display = 'none';
      } else {
        btn.classList.remove('active');
        lbl.innerText = 'Quiet Mode';
        document.getElementById('home-resources').style.display = 'grid';
        document.getElementById('home-meter').style.display = 'block';
        document.getElementById('today-threads-lbl').style.display = 'block';
        document.getElementById('today-threads-list').style.display = 'flex';
        document.getElementById('chronicle-beats-lbl').style.display = 'block';
        document.getElementById('home-chronicle-list').style.display = 'flex';
      }
    }

    // Toggle Technical Graph Mode (FR-042)
    function togglePlainGraph() {
      state.showPlainGraph = !state.showPlainGraph;
      const lbl = document.getElementById('graph-toggle-lbl');
      const svg = document.getElementById('map-svg-element');
      const path12 = document.getElementById('path-1-2');
      const path23 = document.getElementById('path-2-3');
      const path14 = document.getElementById('path-1-4');
      const node1 = document.getElementById('svg-node-1');
      const node2 = document.getElementById('svg-node-2');
      const node3 = document.getElementById('svg-node-3');
      const node4 = document.getElementById('svg-node-4');

      if (state.showPlainGraph) {
        lbl.innerText = 'Resonera View';
        svg.style.background = '#151020';
        path12.setAttribute('d', 'M 20 70 L 45 50');
        path23.setAttribute('d', 'M 45 50 L 75 35');
        path14.setAttribute('d', 'M 20 70 L 30 30');
      } else {
        lbl.innerText = 'Technical Graph';
        svg.style.background = '#0a0812';
        path12.setAttribute('d', 'M 20 70 Q 32 50, 45 50');
        path23.setAttribute('d', 'M 45 50 Q 60 40, 75 35');
        path14.setAttribute('d', 'M 20 70 Q 25 50, 30 30');
      }
    }

    // Map node selector
    function selectMapNode(nodeId) {
      const node = state.nodes[nodeId];
      if (!node) return;

      document.getElementById('map-detail-name').innerText = node.name;
      document.getElementById('map-detail-desc').innerText = node.desc;
      document.getElementById('map-detail-id').innerText = node.id;
      document.getElementById('map-detail-coords').innerText = node.coords;

      const typeBadge = document.getElementById('map-detail-type');
      typeBadge.innerText = node.type.toUpperCase() + ' • ' + node.status.toUpperCase();

      const lockBadge = document.getElementById('map-detail-lock-badge');
      if (node.status === 'locked') {
        lockBadge.style.display = 'block';
      } else {
        lockBadge.style.display = 'none';
      }

      // Reset styles
      document.querySelectorAll('#map-svg-element circle').forEach(c => {
        if (c.getAttribute('stroke') === '#ffffff') {
          c.setAttribute('stroke', 'rgba(255,255,255,0.05)');
        }
      });
    }

    // Select attribute on Attunement Screen
    function selectAttribute(attrId) {
      document.querySelectorAll('.attr-card').forEach(c => c.classList.remove('selected'));
      const activeCard = document.getElementById('attr-card-' + attrId);
      if (activeCard) activeCard.classList.add('selected');
    }

    // Select skill tree node
    function selectTreeNode(skillId) {
      const skills = {
        empathy: { title: 'Collective Harmony', attr: 'EMPATHY', desc: 'Senses team bottlenecks and suggests supportive handoffs.', prov: 'Acquired by completing "Anchor Daily Intentions"' },
        root: { title: 'Luminous Weaver', attr: 'ROOTS', desc: 'Core attunement. Increases affinity with all collaboration flows.', prov: 'Unlocked at onboarding' },
        focus: { title: 'Deep Crystalline Flow', attr: 'FOCUS', desc: 'Blocks notification noise and stabilizes momentum during complex coding sessions.', prov: 'Acquired by completed steps in "Aligning the Luminous Whispers"' },
        wisdom: { title: 'Pattern Scribing', attr: 'WISDOM', desc: 'Auto-generates clean technical diagrams from plain language.', prov: 'Requires Focus Level 17 (Prerequisite locked)' },
        courage: { title: 'Civic Proponent', attr: 'COURAGE', desc: 'Allows proposing major structural changes to the shared civic common.', prov: 'Requires completing 2 gateway encounters' }
      };

      const info = skills[skillId];
      if (!info) return;

      document.getElementById('skill-detail-title').innerText = info.title;
      document.getElementById('skill-detail-attr').innerText = 'AFFECTS ATTRIBUTE: ' + info.attr;
      document.getElementById('skill-detail-desc').innerText = info.desc;
      document.getElementById('skill-detail-provenance').innerText = 'PROVENANCE EVIDENCE: ' + info.prov;

      document.querySelectorAll('.tree-node').forEach(n => n.classList.remove('selected'));
      const activeNode = document.getElementById('tree-node-' + skillId);
      if (activeNode) activeNode.classList.add('selected');
    }

    // Modals control
    function openWhisperModal() { document.getElementById('modal-whisper').classList.add('active'); renderChatStream(); }
    function closeWhisperModal() { document.getElementById('modal-whisper').classList.remove('active'); }

    function openCompletionModal() { document.getElementById('modal-completion').classList.add('active'); }
    function closeCompletionModal() { document.getElementById('modal-completion').classList.remove('active'); }

    // Toggle forms
    function toggleScreenshotAttached() {
      state.screenshotAttached = !state.screenshotAttached;
      const btn = document.getElementById('screenshot-upload-box');
      if (state.screenshotAttached) {
        btn.classList.add('active');
        btn.innerText = 'Screenshot attached successfully ✓';
      } else {
        btn.classList.remove('active');
        btn.innerText = 'Capture / Select Screenshot Image';
      }
    }

    function toggleCriteriaCheckbox() {
      state.criteriaConfirmed = !state.criteriaConfirmed;
      const row = document.getElementById('criteria-checkbox-row');
      const box = row.querySelector('.box');
      if (state.criteriaConfirmed) {
        row.classList.add('active');
        box.innerText = '✓';
      } else {
        row.classList.remove('active');
        box.innerText = '';
      }
    }

    // Complete Step Three manually in Threads Screen
    function completeStepThree() {
      state.activeThread.stepThreeCompleted = true;
      const row = document.getElementById('step-three-row');
      const check = document.getElementById('step-three-check');
      const chip = document.getElementById('step-three-chip');
      const lbl = document.getElementById('step-three-lbl');

      row.classList.add('completed');
      check.innerText = '✓';
      chip.innerText = 'Done';
      chip.className = 'status-chip success';
      lbl.style.textDecoration = 'line-through';
      lbl.style.color = 'var(--text-tertiary)';
    }

    // Submit Turn In Verification & Harmonization
    function submitHarmonization() {
      const notes = document.getElementById('completion-notes').value;
      const link = document.getElementById('completion-link').value;

      if (!notes.trim() || !link.trim() || !state.criteriaConfirmed) {
        alert('Please fill out all required echoes fields and check the verification criteria.');
        return;
      }

      // 1. Update resources
      state.resources.resonance = 90;
      state.resources.harmonics = 470;
      state.resources.insight = 70;
      state.resources.essence = 130;

      document.getElementById('res-val-resonance').innerText = '90';
      document.getElementById('res-val-harmonics').innerText = '470';
      document.getElementById('res-val-insight').innerText = '70';
      document.getElementById('res-val-essence').innerText = '130';

      document.getElementById('meter-lbl-val').innerText = '90 / 100';
      document.getElementById('meter-bar-fill').style.width = '90%';

      // 2. Update player attributes
      state.attributes.focus = 17;
      state.attributes.insight = 14;
      document.getElementById('attr-val-focus').innerText = '17';
      document.getElementById('attr-val-insight').innerText = '14';

      // 3. Mark thread completed
      state.activeThread.completed = true;
      document.getElementById('active-thread-status').innerText = 'Harmonized';
      document.getElementById('active-thread-status').className = 'status-label completed';
      document.getElementById('threads-active-status').innerText = 'Harmonized';
      document.getElementById('threads-active-status').className = 'status-label completed';

      document.getElementById('home-cta-btn').innerHTML = '<span>View Character Attunement</span> <span>🔮</span>';
      document.getElementById('home-cta-btn').setAttribute('onclick', "switchTab('attune')");
      document.getElementById('threads-cta-btn').innerHTML = '<span>Harmonized! View Growth Tree</span> <span>🔮</span>';
      document.getElementById('threads-cta-btn').setAttribute('onclick', "switchTab('attune')");

      // 4. Update map nodes
      state.nodes.node_2.status = 'completed';
      state.nodes.node_3.status = 'unlocked';
      document.getElementById('svg-node-dot-2').setAttribute('fill', '#84cc16');
      document.getElementById('svg-node-3').setAttribute('stroke', '#a855f7');
      document.getElementById('svg-node-3').setAttribute('fill', 'rgba(168, 85, 247, 0.2)');
      document.getElementById('path-2-3').setAttribute('stroke', '#a855f7');
      document.getElementById('path-2-3').removeAttribute('stroke-dasharray');
      document.getElementById('mini-node-gateway').className = 'mini-node done';
      document.getElementById('mini-map-block-status').innerText = '• Unlocked: Whispering Sanctum';

      // 5. Add Chronicle entry
      const newEntry = {
        title: 'Aligning Luminous Whispers Harmonized',
        text: 'Notes: "' + notes + '". Proof link: "' + link + '". The Echo Gateway was tuned, unlocking access to the Whispering Sanctum.',
        timestamp: 'Just now',
        tone: 'resonance'
      };
      state.chronicle.unshift(newEntry);
      renderChronicleStreams();

      // 6. Push Kamiya Dialogue
      state.chat.push({
        sender: 'kamiya',
        role: 'Guide',
        text: 'Magnificent work, Attuner! The synthesis has harmonized the Echo Gateway. I can feel the Whispering Sanctum glowing open. Your focus and insight have reached higher alignments.',
        choices: [
          { label: 'Let’s explore the Whispering Sanctum.', action: 'explore_sanctum' },
          { label: 'Review my attunement progress.', action: 'review_progress' }
        ]
      });

      closeCompletionModal();
      alert('The thread has been successfully harmonized! Your progression results have been updated in the Chronicle and Character Growth Trees.');
      switchTab('home');
    }

    // Seal Personal Reflection in Journal Screen
    function sealReflection() {
      const textarea = document.getElementById('reflection-textarea');
      const text = textarea.value;
      if (!text.trim()) return;

      const newEntry = {
        title: 'Personal Reflection Captured',
        text: text,
        timestamp: 'Just now',
        tone: 'insight'
      };
      state.chronicle.unshift(newEntry);
      renderChronicleStreams();
      textarea.value = '';
      alert('Reflection sealed in Chronicle event store.');
    }

    // Render Chat inside modal overlay
    function renderChatStream() {
      const container = document.getElementById('whisper-chat-stream');
      container.innerHTML = '';

      state.chat.forEach(msg => {
        const wrap = document.createElement('div');
        wrap.className = 'msg-wrap';

        if (msg.sender === 'kamiya') {
          const hdr = document.createElement('div');
          hdr.className = 'msg-kamiya-hdr';
          hdr.innerHTML = '<span>🦉</span> <span>KAMIYA • ' + msg.role.toUpperCase() + '</span>';
          wrap.appendChild(hdr);
        }

        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble ' + msg.sender;
        bubble.innerText = msg.text;
        wrap.appendChild(bubble);

        if (msg.sender === 'kamiya' && msg.choices) {
          const choicesDiv = document.createElement('div');
          choicesDiv.className = 'msg-choices';

          msg.choices.forEach(choice => {
            const card = document.createElement('div');
            card.className = 'choice-card';
            card.innerHTML = '<span>' + choice.label + '</span> <span>🌀</span>';
            card.setAttribute('onclick', "clickChoice('" + choice.label + "', '" + choice.action + "')");
            choicesDiv.appendChild(card);
          });
          wrap.appendChild(choicesDiv);
        }

        container.appendChild(wrap);
      });

      container.scrollTop = container.scrollHeight;
    }

    function handleWhisperInput(event) {
      if (event.key === 'Enter') {
        sendUserWhisper();
      }
    }

    function sendUserWhisper() {
      const input = document.getElementById('whisper-chat-input');
      const text = input.value;
      if (!text.trim()) return;

      state.chat.push({ sender: 'player', text: text });
      input.value = '';
      renderChatStream();

      // Typing simulation
      setTimeout(() => {
        let reply = "I hear you, Attuner. Together we navigate these intentions. The Echo Gateway is unlocked, awaiting interview synthesis details.";
        let choices = [
          { label: 'Explain the Echo Gateway block', action: 'ask_gate' },
          { label: 'Go to active thread completion', action: 'go_completion' }
        ];

        const lower = text.toLowerCase();
        if (lower.includes('gate') || lower.includes('block')) {
          reply = "The Echo Gateway blocks our path to the Whispering Sanctum because it requires unified feedback from collaborators. Peer approval ensures the architecture fits everyone's requirements.";
        }

        state.chat.push({ sender: 'kamiya', role: 'Guide', text: reply, choices: choices });
        renderChatStream();
      }, 1000);
    }

    function clickChoice(label, action) {
      state.chat.push({ sender: 'player', text: label });
      renderChatStream();

      setTimeout(() => {
        let reply = "Fascinating choice. How shall we proceed?";
        if (action === 'ask_gate') {
          reply = "The Echo Gateway represents a synchronization milestone. To open it, you must harmonize the active Thread 'Aligning the Luminous Whispers' by submitting the final Markdown summary of your developer research.";
        } else if (action === 'explore_sanctum') {
          reply = "The Whispering Sanctum is open! It holds deep archives on design patterns and local community guidelines. Your next journey starts here.";
        } else if (action === 'go_completion') {
          closeWhisperModal();
          openCompletionModal();
          return;
        }

        state.chat.push({ sender: 'kamiya', role: 'Guide', text: reply });
        renderChatStream();
      }, 1000);
    }

    // Render Chronicle streams
    function renderChronicleStreams() {
      const homeList = document.getElementById('home-chronicle-list');
      const journalList = document.getElementById('journal-chronicle-stream');

      const generator = item => {
        let toneColor = 'var(--tone-resonance)';
        if (item.tone === 'growth') toneColor = 'var(--tone-growth)';
        if (item.tone === 'essence') toneColor = 'var(--tone-essence)';
        if (item.tone === 'insight') toneColor = 'var(--tone-insight)';

        return \`
          <div class="chronicle-card">
            <div class="chr-header">
              <div class="chr-title-row">
                <div class="chr-dot" style="background-color: \${toneColor};"></div>
                <span>\${item.title}</span>
              </div>
              <span style="color: var(--text-tertiary);">\${item.timestamp}</span>
            </div>
            <div class="chr-text">\${item.text}</div>
          </div>
        \`;
      };

      if (homeList) homeList.innerHTML = state.chronicle.slice(0, 2).map(generator).join('');
      if (journalList) journalList.innerHTML = state.chronicle.map(generator).join('');
    }

    // Trigger Attunement respec confirmation
    function triggerRespec() {
      const confirmRespec = confirm('Are you sure you want to respec your attunement nodes? This returns all allocated harmony points.');
      if (confirmRespec) {
        document.getElementById('tree-node-harmony').className = 'tree-node locked';
        document.getElementById('tree-node-focus').className = 'tree-node locked';
        document.getElementById('tree-node-harmony').querySelector('span').style.opacity = '0.4';
        document.getElementById('tree-node-focus').querySelector('span').style.opacity = '0.4';
        alert('Your attunement nodes have been successfully returned to source essence.');
      }
    }

    // Init values
    renderChronicleStreams();
    selectTreeNode('focus');
    selectMapNode('node_2');
  </script>
</body>
</html>
`;

const server = http.createServer((req, res) => {
  // Always serve our beautiful interactive client on all requests
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Access-Control-Allow-Origin': '*', // allow any Host and origin
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': '*'
  });
  res.end(htmlContent);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Resonera high-fidelity client server listening on http://0.0.0.0:${PORT}`);
});
