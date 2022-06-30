using AirQuality.Models;
using Microsoft.EntityFrameworkCore;

// Add Lab Report File
// https://volosoft.com/blog/File-Upload-Download-with-BLOB-Storage-in-ASP.NET-Core-and-ABP

namespace AirQuality.Data
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions<DataContext> options) : base(options) { }
        public DbSet<Location> Locations { get; set; }
        public DbSet<Device> Devices { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<SensorRecord> SensorRecords { get; set; }
        public DbSet<LabReport> LabReports { get; set; }
        public DbSet<LabReportFile> LabReportFiles { get; set; }
        public DbSet<Robot> Robots { get; set; }
        public DbSet<RobotDestination> RobotDestinations { get; set; }
        public DbSet<RobotPos2D> RobotPos2Ds { get; set; }
        public DbSet<RobotPos2DJunctionPath> RobotPos2DJunctionPaths { get; set; }
        public DbSet<RobotPath> RobotPaths { get; set; }
        public DbSet<RobotTask> RobotTasks { get; set; }
        public DbSet<RobotTaskList> RobotTaskLists { get; set; }
        public DbSet<RobotDispenserMqStatus> RobotDispenserMqStatus { get; set; }
        public DbSet<RobotBaseMqStatus> RobotBaseMqStatuss { get; set; }
    }
}