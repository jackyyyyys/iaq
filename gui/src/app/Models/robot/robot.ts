export interface Robot {
  id:                         string;
  name:                       string;
  d_BattVoltage?:             number;
  d_WaterHigh?:               boolean;
  d_WaterLow?:                boolean;
  D_water_level?:             string;
  battery_percentage?:        number;
  board_temperature:         number;
  localization_quality?:      number;
  is_localization_enabled?:   boolean;
  is_dc_in?:                  boolean;
  is_charging?:               boolean;
  is_map_building_enabled?:   boolean;
}
