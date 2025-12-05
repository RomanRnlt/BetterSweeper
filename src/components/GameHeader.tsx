/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import { RotateCcw, Flag, Timer } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface GameHeaderProps {
  flagCount: number
  mineCount: number
  time: number
  onReset: () => void
}

export function GameHeader({ flagCount, mineCount, time, onReset }: GameHeaderProps) {
  const remainingMines = mineCount - flagCount

  return (
    <div className="flex items-center justify-between gap-4 mb-6">
      <Badge variant="outline" className="flex items-center gap-2 px-4 py-2">
        <Flag className="w-4 h-4" />
        <span className="font-mono text-base">{remainingMines}</span>
      </Badge>

      <Button onClick={onReset} variant="outline" size="icon" className="h-10 w-10">
        <RotateCcw className="w-5 h-5" />
      </Button>

      <Badge variant="outline" className="flex items-center gap-2 px-4 py-2">
        <Timer className="w-4 h-4" />
        <span className="font-mono text-base">{String(time).padStart(3, '0')}</span>
      </Badge>
    </div>
  )
}
