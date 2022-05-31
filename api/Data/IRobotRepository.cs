using System.Threading.Tasks;
using System.Collections.Generic;
using AirQuality.Models;

namespace AirQuality.Data
{
    public interface IRobotRepository
    {
        public Task<List<Robot>> GetRobots();
        public Task<RobotBaseMqStatus> GetRobotBaseMqStatus(string robot_id);
        public Task<List<RobotDispenserMqStatus>> GetRobotDispenserMqStatus(string robot_id);
        public Task<bool> AddRobotDispenserMqStatus(RobotDispenserMqStatus status);
        public Task<bool> AddRobotBaseMqStatus(RobotBaseMqStatus status);
        public Task<List<RobotDestination>> GetRobotDestinations();
        public Task<List<RobotPath>> GetRobotPaths();

        // Robot Task List
        public Task<RobotTaskList> GetRobotTaskList(string robot_id);
        public Task<bool> AddorUpdateRobotTaskList(RobotTaskList list);
        public Task<bool> UpdateRobotTaskList(string robot_id, RobotTaskList list);
        
        // Robot Task
        public Task<bool> CreateRobotTask(RobotTask robotTask);
        public Task<List<RobotTask>> GetRobotTasks(string robot_id);
        public Task<bool> UpdateRobotTask(int id, RobotTask robotTask);
        public Task<bool> DeleteRobotTask(int id);
    }
}