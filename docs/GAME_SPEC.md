# Flash Judgment Game - Game Specification

## Overview

処理速度を鍛える脳トレWebアプリ。UFOV（Useful Field of View）研究に基づき、中央と周辺の刺激を短時間提示して即座に判断する課題。

## Game Flow

```
[Start Screen] --> [Stimulus Display] --> [Answer Phase] --> [Feedback] --> [Next Trial or Result]
     |                                                                            |
     |                          (20 trials)                                       |
     |                                                                            v
     +-----------------------------------------------------------------------[Result Screen]
                                                                                  |
                                                                            [Retry / Home]
```

## Screens

### 1. Start Screen
- Game title
- Rule explanation (brief)
- Start button

### 2. Game Screen

#### Stimulus Phase (100-500ms)
- Center: digit (1-9)
- Periphery: mark (★) at one of 4 positions (top/bottom/left/right)
- After display duration, both disappear

#### Answer Phase
- Question 1: "偶数？奇数？" (Even or Odd?) - 2 buttons
- Question 2: "マークの方向は？" (Direction of mark?) - 4 buttons (上/下/左/右)
- Response time measured from stimulus disappearance to final answer

#### Feedback Phase (500ms)
- Correct: green indicator + "○"
- Incorrect: red indicator + "×" with correct answer shown

#### HUD (always visible during game)
- Current trial number / total (e.g., "5 / 20")
- Current accuracy rate
- Current display duration (difficulty level)

### 3. Result Screen
- Total correct / total trials
- Accuracy rate (%)
- Average response time (ms)
- Fastest response time (ms)
- Minimum display duration reached (best difficulty)
- Retry button
- Back to start button

## Game Logic

### Stimulus Generation
- Center digit: random 1-9
- Peripheral position: random from [top, bottom, left, right]
- No consecutive identical stimuli for both center and peripheral

### Difficulty Adjustment
- Initial display duration: 500ms
- On correct: decrease by 50ms (minimum 100ms)
- On incorrect: increase by 50ms (maximum 500ms)
- "Correct" = both answers correct

### Trial Count
- 20 trials per session

### Scoring
- Both answers must be correct for trial to count as correct
- Response time = time from stimulus disappearance to second answer submission

## Responsive Design

### Desktop (>768px)
- Peripheral marks at larger distance from center
- Answer buttons in horizontal layout

### Mobile (<=768px)
- Peripheral marks closer to center (within viewport)
- Answer buttons sized for touch (min 48px tap target)
- Direction buttons in cross layout

## Technical Notes

- No external state management (React useState/useReducer)
- CSS Modules for styling
- Performance.now() for response time measurement
- requestAnimationFrame for precise timing
