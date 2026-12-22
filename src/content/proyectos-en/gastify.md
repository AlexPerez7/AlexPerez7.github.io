---
title: Gastify
description: Personal expense manager that imports bank statements, categorizes transactions and reconciles the balance.
---

## What it does

- Imports the bank's `.xls` export or the monthly `.pdf` statement, detects duplicates across both formats and reconciles the balance automatically.
- Manual expense entry with live CLP formatting, "Today/Yesterday" shortcuts and suggestions for frequent transactions.
- List grouped by day, with gestures on mobile (swipe to edit or delete, long press to select) and inline editing on desktop.
- Bulk actions and deletion with undo.

## Stack

PWA built with **React + Vite**. Data lives in **Supabase** (Postgres, Auth and Row Level Security), so each user only sees their own records and can sign in from any device.
