/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import { Trophy, Skull } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import type { GameStatus } from '@/types/game'

interface GameOverDialogProps {
  status: GameStatus
  time: number
  onPlayAgain: () => void
}

export function GameOverDialog({ status, time, onPlayAgain }: GameOverDialogProps) {
  const isOpen = status === 'won' || status === 'lost'
  const isWon = status === 'won'

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3 text-2xl">
            {isWon ? (
              <>
                <Trophy className="w-8 h-8 text-yellow-500" />
                <span>Congratulations!</span>
              </>
            ) : (
              <>
                <Skull className="w-8 h-8 text-red-500" />
                <span>Game Over!</span>
              </>
            )}
          </DialogTitle>
          <DialogDescription className="text-base pt-2">
            {isWon ? (
              <>
                You successfully cleared the minefield in <strong>{time} seconds</strong>!
              </>
            ) : (
              "You hit a mine! Better luck next time."
            )}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center">
          <Button onClick={onPlayAgain} size="lg" className="w-full sm:w-auto">
            Play Again
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
