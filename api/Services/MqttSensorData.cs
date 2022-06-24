namespace AirQuality.Services
{
    public class MqttSensorData
    {
        public int CO2 { get; set; }
        public int VOC { get; set; }
        public float RH { get; set; }
        public float TEM { get; set; }
        public int PM25 { get; set; }
        public int ALM { get; set; }
        public int TIME { get; set; }
        public long ts { get; set; }
        public int rank { get; set; }
        public string sensor { get; set; }
    }
}