export interface RobotMessage_go_home
{
  // empty message
}

export interface RobotMessage_goto_destination
{
  destination: string, // destination name
}

export interface RobotMessage_disinfection
{
  disinfection: number, // 0, 1, 2
}

export interface RobotMessage_dispenser_status
{
  RId: number;
  cmd: string;
  val: number;
}

export interface RobotMessage_movement
{
  duration: number,
  velocity: {
    linear: {
      y?: number, // not in use
      x: number, // Range: [-0.3, 0.3]
      z?: number // not in use
    },
    angular: {
      y?: number, // not in use
      x?: number, // not in use
      z: number // Range: [-0.8, 0.8], anti-clockwise: +ve, in radian
    },
  }
}

export interface RobotMessage_base_status
{
  battery_percentage:       number;
  board_temperature:        number;
  localization_quality:     number;
  is_localization_enabled:  boolean;
  is_dc_in:                 boolean;
  is_charging:              boolean;
  is_map_building_enabled:  boolean;
}
