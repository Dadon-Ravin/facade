export type Role = 
  | 'host'
  | 'guest'

export function getOtherRole(role: Role): Role {
  return role === 'host' ? 'guest' : 'host'
}

export type Rank =
  | 'jack'
  | 'queen'
  | 'king'
  | 'ace'
  | 'joker'


export type SelectionState = {
  host: [Rank, Rank] | null
  guest: [Rank, Rank] | null
}

export type Card = {
  rank: Rank
  isRevealed: boolean
}

export type PlayerState = {
  hand: Card[]
  actives: [Card | null, Card | null]
  destroyed: Rank[]
  jokerWinCon: 0 | 1 | 2
}

export type GameState = {
  host: PlayerState
  guest: PlayerState
}

export type Room = 
  | { phase: 'selection'; selection: SelectionState }
  | { phase: 'game'; game: GameState }