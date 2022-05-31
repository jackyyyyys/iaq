namespace AirQuality.Services
{
    public class MqttDispenserStatusData
    {
        public int RId { get; set; }
        public string cmd { get; set; }
        public float val { get; set; }
    }
}