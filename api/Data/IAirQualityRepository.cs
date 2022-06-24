using System.Threading.Tasks;
using System.Collections.Generic;
using AirQuality.Models;

namespace AirQuality.Data
{
    public interface IAirQualityRepository
    {
        public Task<Location> GetLocation(int id);
        public Task<List<Location>> GetLocations();
        public Task<List<User>> GetUsers();
        public Task<bool> AddSensorRecord(SensorRecord record);
        public Task<bool> AddRank(SensorRecord record);
        public Task<List<SensorRecord>> GetSensorRecords(int numOfRecords, string device_id);
    }
}