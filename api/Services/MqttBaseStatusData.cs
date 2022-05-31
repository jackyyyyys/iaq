namespace AirQuality.Services
{
    public class MqttBaseStatusData
    {
        public float battery_percentage { get; set; }
        public bool is_localization_enabled { get; set; }
        public bool is_dc_in { get; set; }
        public bool is_charging { get; set; }
        public float board_temperature { get; set; }
        public float localization_quality { get; set; }
        public bool is_map_building_enabled { get; set; }
        public long CreatedTime { get; set; }
    }
}