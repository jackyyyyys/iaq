namespace AirQuality.Models
{
    public class RobotAllLatestData
    {
        public string robot_id { get; set; }
        public float D_WaterHigh { get; set; }
        public float D_WaterLow { get; set; }
        public float D_BattVoltage { get; set; }
        public float battery_percentage { get; set; }
        public bool is_localization_enabled { get; set; }
        public bool is_dc_in { get; set; }
        public bool is_charging { get; set; }
        public float board_temperature { get; set; }
        public float localization_quality { get; set; }
        public bool is_map_building_enabled { get; set; }
    }
}