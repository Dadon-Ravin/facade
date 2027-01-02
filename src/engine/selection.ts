import { Role, Rank, SelectionState, GameState, Room, getOtherRole, Card } from './types.js'

type submitSelectionCommand = {
  type: 'submitSelection'
  role: Role
  actives: [Rank, Rank]
}

export function submitSelectionHandler(command: submitSelectionCommand, room: SelectionState): Room {
  // Validate the command
  const { role, actives } = command;
  const otherRole = getOtherRole(role);

  if (room[role] !== null) {
    throw new Error(`selection already submitted`)
  }

  if (actives[0] === actives[1]) {
    if (actives[0] !== 'joker') {
      throw new Error('duplicate selection ranks')
    }
  }
  
  // Update selection state with the submitted actives
  const newSelectionState: SelectionState = {
    ...room,
    [role]: actives,
  }

  // check if other player has submitted
  if (newSelectionState[otherRole] === null) {
    // if other player has not submitted, return the updated room in selection phase
    return { phase: 'selection', selection: newSelectionState }
  }
  // if both players have submitted, transition to game phase
  const gameState = initializeGameState(newSelectionState)
  return { phase: 'game', game: gameState }
}

function initializeGameState(selection: SelectionState): GameState {
  if (selection.host === null || selection.guest === null) {
    throw new Error('not all players submitted selections')
  }

  // get both player's actives
  const hostActives: [Card, Card] = [
    {
      rank: selection.host[0],
      isRevealed: false
    },
    {
      rank: selection.host[1],
      isRevealed: false
    }
  ]

  const guestActives: [Card, Card] = [
    {
      rank: selection.guest[0],
      isRevealed: false
    },
    {
      rank: selection.guest[1],
      isRevealed: false
    }
  ]

  // get both players' hands by removing the selected actives from initial hand
  const initialHand: Rank[] = ['jack', 'queen', 'king', 'ace', 'joker', 'joker']
  const hostHand: Card[] = initialHand
    .filter(rank => !selection.host!.includes(rank))
    .map(rank => ({ rank, isRevealed: false }))
  
  const guestHand: Card[] = initialHand
    .filter(rank => !selection.guest!.includes(rank))
    .map(rank => ({ rank, isRevealed: false }))
  
  return {
    host: {
      hand: hostHand,
      actives: hostActives,
      destroyed: [],
      jokerWinCon: 0,
    },
    guest: {
      hand: guestHand,
      actives: guestActives,
      destroyed: [],
      jokerWinCon: 0,
    }
  }
}