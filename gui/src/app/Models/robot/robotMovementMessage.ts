export interface RobotMovementMessage {
  duration: number,
  velocity: {
    linear: {
      y?: number | null,
      x: number,
      z?: number | null,
    },
    angular: {
      y?: number | null,
      x?: number | null,
      z: number,
    }
  }
}
