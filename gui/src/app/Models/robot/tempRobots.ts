import { Robot } from "./robot"

export const temp_robots: Robot[] = [
  {
    id:                       "DF9AEEDFF5E8F190D6E9F39B1A442A7D",
    name:                     "Robot 1",
    d_BattVoltage:            13.2,
    d_WaterHigh:           true,
    d_WaterLow:            true,
    battery_percentage:       30,
    board_temperature:        30,
    localization_quality:     30,
    is_localization_enabled:  true,
    is_dc_in:                 true,
    is_charging:              true,
    is_map_building_enabled:  true,
  },
  {
    id:                       "DF9AC0D8F5E8F190D6E9F39B1A44047A",
    name:                     "Robot 2",
    d_BattVoltage:            13.0,
    d_WaterHigh:           false,
    d_WaterLow:            true,
    battery_percentage:       60,
    board_temperature:        60,
    localization_quality:     60,
    is_localization_enabled:  false,
    is_dc_in:                 false,
    is_charging:              false,
    is_map_building_enabled:  false,
  }
]
