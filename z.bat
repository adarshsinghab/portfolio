@echo off
title Portfolio Folder Generator

echo Creating custom portfolio structure...
echo.

:: Components
mkdir components 2>nul
mkdir components\layout 2>nul
mkdir components\loader 2>nul
mkdir components\hero 2>nul
mkdir components\sections 2>nul
mkdir components\motion 2>nul
mkdir components\ui 2>nul

:: Hooks
mkdir hooks 2>nul

:: Lib
mkdir lib 2>nul

:: Styles
mkdir styles 2>nul

:: Types
mkdir types 2>nul

:: Public assets
mkdir public\images 2>nul
mkdir public\images\hero 2>nul
mkdir public\images\projects 2>nul
mkdir public\images\profile 2>nul
mkdir public\icons 2>nul
mkdir public\models 2>nul

:: Layout files
type nul > components\layout\Navbar.tsx
type nul > components\layout\Container.tsx
type nul > components\layout\Dock.tsx

:: Loader
type nul > components\loader\IntroLoader.tsx

:: Hero
type nul > components\hero\Hero.tsx
type nul > components\hero\HeroLeft.tsx
type nul > components\hero\HeroCenter.tsx
type nul > components\hero\HeroRight.tsx
type nul > components\hero\FloatingCard.tsx
type nul > components\hero\ScrollIndicator.tsx

:: Sections
type nul > components\sections\About.tsx
type nul > components\sections\Skills.tsx
type nul > components\sections\Projects.tsx
type nul > components\sections\Contact.tsx

:: Motion
type nul > components\motion\FadeUp.tsx
type nul > components\motion\Reveal.tsx
type nul > components\motion\Stagger.tsx

:: UI
type nul > components\ui\Button.tsx
type nul > components\ui\GlassCard.tsx
type nul > components\ui\Magnetic.tsx

:: Hooks
type nul > hooks\useMouse.ts
type nul > hooks\useScroll.ts
type nul > hooks\useDevice.ts

:: Lib
type nul > lib\utils.ts
type nul > lib\constants.ts

:: Styles
type nul > styles\animations.css

:: Types
type nul > types\index.ts

echo.
echo ======================================
echo Portfolio structure created successfully
echo ======================================
pause