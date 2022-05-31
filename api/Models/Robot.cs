using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace AirQuality.Models
{
    public class Robot
    {
        [Key]
        public string id { get; set; }
        public string name { get; set; }
        public List<RobotTask> RobotTasks { get; set; }
        public List<RobotTaskList> RobotTaskLists { get; set; }
    }
}
