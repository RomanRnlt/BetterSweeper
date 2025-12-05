/**
 * Copyright (c) 2025 Roman Reinelt / RNLT Labs
 *
 * This software is proprietary and confidential.
 * Unauthorized use, reproduction, or distribution is prohibited.
 * For licensing information, contact: hello@rnltlabs.de
 */

import { useGame } from '@/hooks/useGame'
import { GameHeader } from '@/components/GameHeader'
import { GameBoard } from '@/components/GameBoard'
import { GameOverDialog } from '@/components/GameOverDialog'
import { GameSettings } from '@/components/GameSettings'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

function App() {
  const { gameState, settings, handleCellClick, handleCellRightClick, resetGame, handleSettingsChange } = useGame()

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-background via-background to-accent/10">
      <Card className="w-fit shadow-2xl border-2">
        <CardHeader className="text-center space-y-4">
          <div>
            <CardTitle className="text-4xl font-bold tracking-tight">BetterSweeper</CardTitle>
            <CardDescription className="text-base mt-2">
              Click to reveal cells, right-click to place flags
            </CardDescription>
          </div>
          <GameSettings
            settings={settings}
            onSettingsChange={handleSettingsChange}
            disabled={gameState.status === 'playing'}
          />
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <GameHeader
            flagCount={gameState.flagCount}
            mineCount={gameState.mineCount}
            time={gameState.time}
            onReset={resetGame}
          />
          <div className="overflow-x-auto max-w-full">
            <GameBoard
              board={gameState.board}
              onCellClick={handleCellClick}
              onCellRightClick={handleCellRightClick}
            />
          </div>
        </CardContent>
      </Card>

      <GameOverDialog
        status={gameState.status}
        time={gameState.time}
        onPlayAgain={resetGame}
      />
    </div>
  )
}

export default App
