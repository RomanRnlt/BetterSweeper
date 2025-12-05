/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { GameSettings, DifficultyPreset } from '@/types/settings'
import { DIFFICULTY_PRESETS } from '@/types/settings'

interface GameSettingsProps {
  settings: GameSettings
  onSettingsChange: (settings: GameSettings) => void
  disabled?: boolean
}

export function GameSettings({ settings, onSettingsChange, disabled }: GameSettingsProps) {
  const handlePresetChange = (preset: DifficultyPreset) => {
    if (preset === 'custom') {
      onSettingsChange({ ...settings, preset })
    } else {
      onSettingsChange({
        ...DIFFICULTY_PRESETS[preset],
        preset,
      })
    }
  }

  const handleCustomChange = (field: 'width' | 'height' | 'mineCount', value: number) => {
    onSettingsChange({
      ...settings,
      preset: 'custom',
      [field]: Math.max(1, value),
    })
  }

  return (
    <div className="w-full space-y-4">
      {/* Difficulty Presets */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-sm font-medium text-muted-foreground mr-2">Difficulty:</span>
        <Button
          variant={settings.preset === 'beginner' ? 'default' : 'outline'}
          size="sm"
          onClick={() => handlePresetChange('beginner')}
          disabled={disabled}
        >
          Beginner
        </Button>
        <Button
          variant={settings.preset === 'intermediate' ? 'default' : 'outline'}
          size="sm"
          onClick={() => handlePresetChange('intermediate')}
          disabled={disabled}
        >
          Intermediate
        </Button>
        <Button
          variant={settings.preset === 'expert' ? 'default' : 'outline'}
          size="sm"
          onClick={() => handlePresetChange('expert')}
          disabled={disabled}
        >
          Expert
        </Button>
        <Button
          variant={settings.preset === 'custom' ? 'default' : 'outline'}
          size="sm"
          onClick={() => handlePresetChange('custom')}
          disabled={disabled}
        >
          Custom
        </Button>
      </div>

      {/* Custom Settings */}
      {settings.preset === 'custom' && (
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted-foreground">Width:</label>
            <input
              type="number"
              min="5"
              max="50"
              value={settings.width}
              onChange={(e) => handleCustomChange('width', parseInt(e.target.value) || 5)}
              disabled={disabled}
              className="w-16 px-2 py-1 text-sm border border-border rounded bg-background text-foreground"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted-foreground">Height:</label>
            <input
              type="number"
              min="5"
              max="30"
              value={settings.height}
              onChange={(e) => handleCustomChange('height', parseInt(e.target.value) || 5)}
              disabled={disabled}
              className="w-16 px-2 py-1 text-sm border border-border rounded bg-background text-foreground"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-muted-foreground">Mines:</label>
            <input
              type="number"
              min="1"
              max={Math.floor(settings.width * settings.height * 0.8)}
              value={settings.mineCount}
              onChange={(e) => handleCustomChange('mineCount', parseInt(e.target.value) || 1)}
              disabled={disabled}
              className="w-16 px-2 py-1 text-sm border border-border rounded bg-background text-foreground"
            />
          </div>
        </div>
      )}

      {/* Current Settings Info */}
      {settings.preset !== 'custom' && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="outline">{settings.width}×{settings.height}</Badge>
          <span>•</span>
          <Badge variant="outline">{settings.mineCount} mines</Badge>
        </div>
      )}
    </div>
  )
}
