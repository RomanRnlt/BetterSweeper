/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

export type DifficultyPreset = 'beginner' | 'intermediate' | 'expert' | 'custom'

export interface GameSettings {
  width: number
  height: number
  mineCount: number
  preset: DifficultyPreset
}

export const DIFFICULTY_PRESETS: Record<Exclude<DifficultyPreset, 'custom'>, Omit<GameSettings, 'preset'>> = {
  beginner: {
    width: 9,
    height: 9,
    mineCount: 10,
  },
  intermediate: {
    width: 16,
    height: 16,
    mineCount: 40,
  },
  expert: {
    width: 30,
    height: 16,
    mineCount: 99,
  },
}
