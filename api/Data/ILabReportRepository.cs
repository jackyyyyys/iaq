using System.Threading.Tasks;
using System.Collections.Generic;
using AirQuality.Models;

namespace AirQuality.Data
{
    public interface ILabReportRepository
    {
        public Task<Location> GetLocation(int id);
        public Task<bool> AddLabReport(LabReport report);
        public Task<LabReport> GetLabReport(string report_id);
        public Task<List<LabReport>> GetLabReports();
        public Task<bool> UpdateLabReport(int id, LabReport report);
        public Task<bool> DeleteLabReport(int id);
    }
}